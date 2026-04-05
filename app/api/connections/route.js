import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const connections = await prisma.connection.findMany({
      where: {
        OR: [{ requesterId: session.user.id }, { recipientId: session.user.id }],
        status: 'accepted',
      },
      include: {
        requester: { select: { id:true,name:true,email:true,image:true,headline:true,onlineStatus:true } },
        recipient: { select: { id:true,name:true,email:true,image:true,headline:true,onlineStatus:true } },
      },
    });
    return NextResponse.json({ connections });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { recipientId, note } = await req.json();
    if (recipientId === session.user.id) return NextResponse.json({ error: 'Cannot connect with yourself' }, { status: 400 });
    const conn = await prisma.connection.create({
      data: { requesterId: session.user.id, recipientId, note },
    });
    return NextResponse.json({ connection: conn }, { status: 201 });
  } catch (err) {
    if (err.code === 'P2002') return NextResponse.json({ error: 'Connection already exists' }, { status: 409 });
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
