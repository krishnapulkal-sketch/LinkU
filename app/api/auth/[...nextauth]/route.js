import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import GithubProvider from 'next-auth/providers/github';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email'    },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email.toLowerCase() },
        });
        if (!user)         throw new Error('No account found with this email');
        if (!user.password) throw new Error('Please sign in with your OAuth provider');

        const valid = await bcrypt.compare(credentials.password, user.password);
        if (!valid) throw new Error('Incorrect password');

        await prisma.user.update({
          where: { id: user.id },
          data:  { lastSeen: new Date(), onlineStatus: 'online' },
        });

        return { id: user.id, name: user.name, email: user.email, image: user.image, role: user.role };
      },
    }),

    ...(process.env.GOOGLE_CLIENT_ID ? [GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })] : []),

    ...(process.env.GITHUB_CLIENT_ID ? [GithubProvider({
      clientId:     process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    })] : []),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'credentials') return true;
      // OAuth sign-in — upsert user
      const existing = await prisma.user.findUnique({ where: { email: user.email } });
      if (!existing) {
        await prisma.user.create({
          data: {
            name: user.name, email: user.email, image: user.image,
            role: 'student', oauthProvider: account.provider,
            oauthId: account.providerAccountId, isVerified: true, onlineStatus: 'online',
          },
        });
      } else {
        await prisma.user.update({
          where: { id: existing.id },
          data:  { image: user.image, oauthProvider: account.provider, onlineStatus: 'online', lastSeen: new Date() },
        });
      }
      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (user) { token.id = user.id; token.role = user.role; }
      if (trigger === 'update' && session) { token.name = session.name; token.role = session.role; }
      return token;
    },

    async session({ session, token }) {
      if (token) { session.user.id = token.id; session.user.role = token.role; }
      return session;
    },
  },

  events: {
    async signOut({ token }) {
      if (token?.id) {
        await prisma.user.update({
          where: { id: token.id },
          data:  { onlineStatus: 'offline', lastSeen: new Date() },
        }).catch(() => {});
      }
    },
  },

  pages:   { signIn: '/auth/login', error: '/auth/login' },
  session: { strategy: 'jwt', maxAge: 30 * 24 * 60 * 60 },
  secret:  process.env.NEXTAUTH_SECRET,
  debug:   process.env.NODE_ENV === 'development',
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
