import { CreateReviewDto, Review } from './../models/review';
import axios from 'axios';

import { CreateBookingDto, Room } from '@/models/room';
import sanityClient, { isSanityConfigured } from './sanity';
import * as queries from './sanityQueries';
import { Booking } from '@/models/booking';
import { UpdateReviewDto } from '@/models/review';
import { mockFeaturedRoom, mockRooms, mockUser } from './mockData';

export async function getFeaturedRoom() {
  if (!isSanityConfigured()) return mockFeaturedRoom;

  try {
    const result = await sanityClient.fetch<Room>(
      queries.getFeaturedRoomQuery,
      {},
      { cache: 'no-cache' }
    );
    return result ?? mockFeaturedRoom;
  } catch {
    return mockFeaturedRoom;
  }
}

export async function getRooms() {
  if (!isSanityConfigured()) return mockRooms;

  try {
    const result = await sanityClient.fetch<Room[]>(
      queries.getRoomsQuery,
      {},
      { cache: 'no-cache' }
    );
    return result?.length ? result : mockRooms;
  } catch {
    return mockRooms;
  }
}

export async function getRoom(slug: string) {
  if (!isSanityConfigured()) {
    return mockRooms.find(room => room.slug.current === slug) ?? mockRooms[0];
  }

  try {
    const result = await sanityClient.fetch<Room>(
      queries.getRoom,
      { slug },
      { cache: 'no-cache' }
    );
    return (
      result ??
      mockRooms.find(room => room.slug.current === slug) ??
      mockRooms[0]
    );
  } catch {
    return (
      mockRooms.find(room => room.slug.current === slug) ?? mockRooms[0]
    );
  }
}

export const createBooking = async ({
  adults,
  checkinDate,
  checkoutDate,
  children,
  discount,
  hotelRoom,
  numberOfDays,
  totalPrice,
  user,
}: CreateBookingDto) => {
  const mutation = {
    mutations: [
      {
        create: {
          _type: 'booking',
          user: { _type: 'reference', _ref: user },
          hotelRoom: { _type: 'reference', _ref: hotelRoom },
          checkinDate,
          checkoutDate,
          numberOfDays,
          adults,
          children,
          totalPrice,
          discount,
        },
      },
    ],
  };

  const { data } = await axios.post(
    `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2021-10-21/data/mutate/${process.env.NEXT_PUBLIC_SANITY_DATASET}`,
    mutation,
    { headers: { Authorization: `Bearer ${process.env.SANITY_STUDIO_TOKEN}` } }
  );

  return data;
};

export const updateHotelRoom = async (hotelRoomId: string) => {
  const mutation = {
    mutations: [
      {
        patch: {
          id: hotelRoomId,
          set: {
            isBooked: true,
          },
        },
      },
    ],
  };

  const { data } = await axios.post(
    `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2021-10-21/data/mutate/${process.env.NEXT_PUBLIC_SANITY_DATASET}`,
    mutation,
    { headers: { Authorization: `Bearer ${process.env.SANITY_STUDIO_TOKEN}` } }
  );

  return data;
};

export async function getUserBookings(userId: string) {
  if (!isSanityConfigured()) return [] as Booking[];

  try {
    const result = await sanityClient.fetch<Booking[]>(
      queries.getUserBookingsQuery,
      {
        userId,
      },
      { cache: 'no-cache' }
    );
    return result ?? [];
  } catch {
    return [] as Booking[];
  }
}

export async function getUserData(userId: string) {
  if (!isSanityConfigured()) return mockUser;

  try {
    const result = await sanityClient.fetch(
      queries.getUserDataQuery,
      { userId },
      { cache: 'no-cache' }
    );
    return result ?? mockUser;
  } catch {
    return mockUser;
  }
}

export async function checkReviewExists(
  userId: string,
  hotelRoomId: string
): Promise<null | { _id: string }> {
  const query = `*[_type == 'review' && user._ref == $userId && hotelRoom._ref == $hotelRoomId][0] {
    _id
  }`;

  const params = {
    userId,
    hotelRoomId,
  };

  if (!isSanityConfigured()) return null;

  try {
    const result = await sanityClient.fetch(query, params);
    return result ? result : null;
  } catch {
    return null;
  }
}

export const updateReview = async ({
  reviewId,
  reviewText,
  userRating,
}: UpdateReviewDto) => {
  const mutation = {
    mutations: [
      {
        patch: {
          id: reviewId,
          set: {
            text: reviewText,
            userRating,
          },
        },
      },
    ],
  };

  const { data } = await axios.post(
    `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2021-10-21/data/mutate/${process.env.NEXT_PUBLIC_SANITY_DATASET}`,
    mutation,
    { headers: { Authorization: `Bearer ${process.env.SANITY_STUDIO_TOKEN}` } }
  );

  return data;
};

export const createReview = async ({
  hotelRoomId,
  reviewText,
  userId,
  userRating,
}: CreateReviewDto) => {
  const mutation = {
    mutations: [
      {
        create: {
          _type: 'review',
          user: {
            _type: 'reference',
            _ref: userId,
          },
          hotelRoom: {
            _type: 'reference',
            _ref: hotelRoomId,
          },
          userRating,
          text: reviewText,
        },
      },
    ],
  };

  const { data } = await axios.post(
    `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2021-10-21/data/mutate/${process.env.NEXT_PUBLIC_SANITY_DATASET}`,
    mutation,
    { headers: { Authorization: `Bearer ${process.env.SANITY_STUDIO_TOKEN}` } }
  );

  return data;
};

export async function getRoomReviews(roomId: string) {
  if (!isSanityConfigured()) return [] as Review[];

  try {
    const result = await sanityClient.fetch<Review[]>(
      queries.getRoomReviewsQuery,
      {
        roomId,
      },
      { cache: 'no-cache' }
    );
    return result ?? [];
  } catch {
    return [] as Review[];
  }
}
