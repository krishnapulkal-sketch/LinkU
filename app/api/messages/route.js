import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/db';

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { searchParams } = new URL(req.url);
    const conversationId  = searchParams.get('conversationId');
    const page  = parseInt(searchParams.get('page') || '1');
    const limit = 50;
    const messages = await prisma.message.findMany({
      where: { conversationId, isDeleted: false },
      include: { sender: { select: { id:true,name:true,image:true } } },
      orderBy: { createdAt: 'asc' },
      skip:  (page-1) * limit,
      take:  limit,
    });
    return NextResponse.json({ messages });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { conversationId, receiverId, content } = await req.json();
    if (!content?.trim()) return NextResponse.json({ error: 'Content required' }, { status: 400 });

    const [message] = await prisma.$transaction([
      prisma.message.create({
        data: { conversationId, senderId: session.user.id, receiverId, content: content.trim() },
      }),
      prisma.conversation.update({
        where: { id: conversationId },
        data:  { lastMessageAt: new Date(), lastMessageText: content.trim() },
      }),
    ]);
    return NextResponse.json({ message }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
