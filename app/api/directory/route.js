import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const q        = searchParams.get('q')        || '';
    const industry = searchParams.get('industry') || '';
    const role     = searchParams.get('role')     || '';
    const avail    = searchParams.get('available') === 'true';
    const sort     = searchParams.get('sort')     || 'rating';
    const page     = parseInt(searchParams.get('page') || '1');
    const limit    = 12;

    const where = {
      isActive: true,
      ...(role && role !== 'all' ? { role } : {}),
      ...(industry ? { industry } : {}),
      ...(avail ? { mentorAvailable: true } : {}),
      ...(q ? {
        OR: [
          { name:           { contains: q } },
          { headline:       { contains: q } },
          { currentCompany: { contains: q } },
          { skills:         { contains: q } },
        ],
      } : {}),
    };

    const orderBy = {
      rating:  { rating: 'desc' },
      conns:   { connectionsCount: 'desc' },
      name:    { name: 'asc' },
      recent:  { createdAt: 'desc' },
    }[sort] ?? { rating: 'desc' };

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        orderBy,
        skip:  (page - 1) * limit,
        take:  limit,
        select: {
          id: true, name: true, email: true, image: true, role: true,
          headline: true, bio: true, location: true, skills: true,
          currentRole: true, currentCompany: true, industry: true,
          graduationYear: true, rating: true, connectionsCount: true,
          onlineStatus: true, mentorAvailable: true, mentorFocusAreas: true,
          badges: true, profileCompletion: true,
        },
      }),
      prisma.user.count({ where }),
    ]);

    // Parse JSON fields
    const parsed = users.map(u => ({
      ...u,
      skills:           JSON.parse(u.skills || '[]'),
      mentorFocusAreas: JSON.parse(u.mentorFocusAreas || '[]'),
      badges:           JSON.parse(u.badges || '[]'),
    }));

    return NextResponse.json({ users: parsed, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    console.error('[DIRECTORY]', err);
    return NextResponse.json({ error: 'Failed to fetch directory' }, { status: 500 });
  }
}
