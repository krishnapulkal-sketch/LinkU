import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectDB } from '@/lib/db';
import { Conversation, Message } from '@/models/index';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const convos = await Conversation.find({ participants: session.user.id, isActive: true })
      .populate('participants', 'name email image onlineStatus lastSeen')
      .populate('lastMessage', 'content createdAt')
      .sort({ lastMessageAt: -1 })
      .lean();
    return NextResponse.json({ conversations: convos });
  } catch (err) {
    console.error('[CONVOS GET]', err);
    return NextResponse.json({ error: 'Failed to fetch conversations' }, { status: 500 });
  }
}
