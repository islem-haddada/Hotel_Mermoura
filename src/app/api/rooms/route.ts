import { NextResponse } from 'next/server';

import { getRooms } from '@/libs/apis';

export async function GET() {
  try {
    const rooms = await getRooms();
    return NextResponse.json(rooms, { status: 200 });
  } catch (error) {
    console.error('Getting rooms failed', error);
    return NextResponse.json(
      { error: 'Unable to fetch rooms' },
      { status: 500 }
    );
  }
}
