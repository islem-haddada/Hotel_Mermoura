import { createClient } from 'next-sanity';

// Fallback values keep the client from throwing when no .env is configured.
const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_STUDIO_TOKEN || undefined,
  apiVersion: '2021-10-21',
});

/** True when a real Sanity project id has been configured. */
export const isSanityConfigured = () => {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  return Boolean(projectId && projectId !== 'placeholder');
};

export default sanityClient;
