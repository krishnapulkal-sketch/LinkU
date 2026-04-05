import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';

export async function POST(req) {
  try {
    const { name, email, password, role = 'student', graduationYear, department, batch } = await req.json();

    if (!name?.trim() || !email?.trim() || !password)
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 });
    if (password.length < 8)
      return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 });
    if (!['student', 'alumni'].includes(role))
      return NextResponse.json({ error: 'Invalid role' }, { status: 400 });

    const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
    if (existing)
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 409 });

    const hashed = await bcrypt.hash(password, 12);

    let profileCompletion = 20;
    if (graduationYear) profileCompletion += 5;
    if (department)     profileCompletion += 5;

    const user = await prisma.user.create({
      data: {
        name:              name.trim(),
        email:             email.toLowerCase().trim(),
        password:          hashed,
        role,
        graduationYear:    graduationYear ? parseInt(graduationYear) : null,
        department:        department || null,
        batch:             batch || null,
        profileCompletion,
        oauthProvider:     'credentials',
        onlineStatus:      'online',
      },
    });

    return NextResponse.json({ message: 'Account created successfully', userId: user.id }, { status: 201 });
  } catch (err) {
    console.error('[REGISTER]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
