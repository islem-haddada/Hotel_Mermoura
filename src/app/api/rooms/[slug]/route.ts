import { NextResponse } from 'next/server';

import { getRoom } from '@/libs/apis';

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const room = await getRoom(params.slug);

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 });
    }

    return NextResponse.json(room, { status: 200 });
  } catch (error) {
    console.error('Getting room failed', error);
    return NextResponse.json(
      { error: 'Unable to fetch room' },
      { status: 500 }
    );
  }
}
