import { NextAuthOptions } from 'next-auth';
import { SanityAdapter, SanityCredentials } from 'next-auth-sanity';
import GithubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';

import sanityClient, { isSanityConfigured } from './sanity';

// Only register providers whose credentials are actually configured,
// so NextAuth never starts with a broken provider configuration.
const providers: NextAuthOptions['providers'] = [
  SanityCredentials(sanityClient),
];

// Without a Sanity backend nothing can validate a login, so offer a demo
// credentials provider that always succeeds — this keeps the profile /
// bookings pages reachable while the app runs on mock data.
if (!isSanityConfigured()) {
  providers.push(
    CredentialsProvider({
      id: 'demo',
      name: 'Demo Login (no backend connected)',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize() {
        return {
          id: 'mock-user',
          name: 'Guest User',
          email: 'guest@hotelmermoura.com',
          image: '/images/hero-2.jpeg',
        };
      },
    })
  );
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  providers.push(
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    })
  );
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

export const authOptions: NextAuthOptions = {
  providers,
  session: {
    strategy: 'jwt',
  },
  adapter: SanityAdapter(sanityClient),
  debug: process.env.NODE_ENV === 'development',
  secret: process.env.NEXTAUTH_SECRET || 'hotel-mermoura-dev-secret',
  callbacks: {
    session: async ({ session, token }) => {
      const userEmail = token.email;

      try {
        const userIdObj = await sanityClient.fetch<{ _id: string } | null>(
          `*[_type == "user" && email == $email][0] {
              _id
          }`,
          { email: userEmail }
        );

        return {
          ...session,
          user: {
            ...session.user,
            id: userIdObj?._id ?? token.sub ?? '',
          },
        };
      } catch {
        // Backend not configured — fall back to the token id so the
        // session shape stays valid and pages keep working.
        return {
          ...session,
          user: {
            ...session.user,
            id: token.sub ?? '',
          },
        };
      }
    },
  },
};
