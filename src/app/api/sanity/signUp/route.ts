import { signUpHandler } from 'next-auth-sanity';
import { NextResponse } from 'next/server';

import sanityClient, { isSanityConfigured } from '@/libs/sanity';

// The library types the handler as (req, res) but in the app router it
// receives a Request and returns a Response — normalize the signature.
const handler = signUpHandler(sanityClient) as (
  req: Request
) => Promise<Response | undefined>;

export async function POST(req: Request) {
  // Demo mode: no Sanity backend, so accept the sign-up locally and let the
  // user sign in with the demo credentials provider instead.
  if (!isSanityConfigured()) {
    return NextResponse.json(
      { _id: 'mock-user', message: 'Signed up in demo mode' },
      { status: 200 }
    );
  }

  const response = await handler(req);

  return response ?? NextResponse.json({ error: 'Signup failed' }, { status: 500 });
}
