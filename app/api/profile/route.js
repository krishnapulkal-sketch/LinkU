import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { id:true,name:true,email:true,image:true,role:true,headline:true,bio:true,location:true,
        skills:true,interests:true,currentRole:true,currentCompany:true,industry:true,
        experience:true,education:true,socialLinks:true,graduationYear:true,department:true,
        mentorAvailable:true,mentorFocusAreas:true,mentorBio:true,badges:true,
        rating:true,connectionsCount:true,profileViews:true,profileCompletion:true,
        onlineStatus:true,lastSeen:true,createdAt:true },
    });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
    return NextResponse.json({ user: {
      ...user,
      skills:      JSON.parse(user.skills || '[]'),
      interests:   JSON.parse(user.interests || '[]'),
      experience:  JSON.parse(user.experience || '[]'),
      education:   JSON.parse(user.education || '[]'),
      socialLinks: JSON.parse(user.socialLinks || '{}'),
      badges:      JSON.parse(user.badges || '[]'),
      mentorFocusAreas: JSON.parse(user.mentorFocusAreas || '[]'),
    }});
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const body = await req.json();
    const data = {};
    const strFields = ['name','headline','bio','location','currentRole','currentCompany','industry','department'];
    const jsonFields = ['skills','interests','experience','education','socialLinks','mentorFocusAreas'];
    const boolFields = ['mentorAvailable'];
    const intFields  = ['graduationYear','mentorLength','mentorMaxMentees'];

    for (const f of strFields)  if (body[f] !== undefined) data[f] = body[f];
    for (const f of jsonFields) if (body[f] !== undefined) data[f] = JSON.stringify(body[f]);
    for (const f of boolFields) if (body[f] !== undefined) data[f] = body[f];
    for (const f of intFields)  if (body[f] !== undefined) data[f] = parseInt(body[f]);

    const user = await prisma.user.update({ where:{ id: session.user.id }, data });
    return NextResponse.json({ user });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
