import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';

import { getUserBookings } from '@/libs/apis';
import { authOptions } from '@/libs/auth';

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    );
  }

  try {
    const bookings = await getUserBookings(session.user.id);
    return NextResponse.json(bookings, { status: 200 });
  } catch (error) {
    console.error('Getting bookings failed', error);
    return NextResponse.json(
      { error: 'Unable to fetch bookings' },
      { status: 500 }
    );
  }
}
