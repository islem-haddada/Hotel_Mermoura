import { Room as PrismaRoom } from '@prisma/client';

import prisma from './prisma';
import { CreateBookingDto, Room } from '@/models/room';
import { Booking } from '@/models/booking';
import { Review, CreateReviewDto, UpdateReviewDto } from '@/models/review';
import { User } from '@/models/user';

/** Shape a Prisma room row into the Room type the UI expects. */
function toRoom(room: PrismaRoom): Room {
  return {
    _id: room.id,
    coverImage: { url: room.coverImage },
    description: room.description,
    dimension: room.dimension,
    discount: room.discount,
    images: (room.images as Room['images']) ?? [],
    isBooked: room.isBooked,
    isFeatured: room.isFeatured,
    name: room.name,
    numberOfBeds: room.numberOfBeds,
    offeredAmenities: (room.offeredAmenities as Room['offeredAmenities']) ?? [],
    price: room.price,
    slug: { _type: 'slug', current: room.slug },
    specialNote: room.specialNote,
    type: room.type,
  };
}

// ---------------------------------------------------------------------------
// Rooms
// ---------------------------------------------------------------------------

export async function getFeaturedRoom(): Promise<Room> {
  const room = await prisma.room.findFirst({
    where: { isFeatured: true },
    orderBy: { createdAt: 'desc' },
  });

  if (room) return toRoom(room);

  const fallback = await prisma.room.findFirst();
  if (!fallback) throw new Error('No rooms in the database. Run: npx prisma db seed');
  return toRoom(fallback);
}

export async function getRooms(): Promise<Room[]> {
  const rooms = await prisma.room.findMany({ orderBy: { createdAt: 'desc' } });
  return rooms.map(toRoom);
}

export async function getRoom(slug: string): Promise<Room | null> {
  const room = await prisma.room.findUnique({ where: { slug } });
  return room ? toRoom(room) : null;
}

// ---------------------------------------------------------------------------
// Bookings
// ---------------------------------------------------------------------------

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
  const booking = await prisma.booking.create({
    data: {
      userId: user,
      roomId: hotelRoom,
      checkinDate: new Date(checkinDate),
      checkoutDate: new Date(checkoutDate),
      numberOfDays,
      adults,
      children,
      totalPrice,
      discount,
    },
  });

  return booking;
};

export const updateHotelRoom = async (hotelRoomId: string) => {
  return prisma.room.update({
    where: { id: hotelRoomId },
    data: { isBooked: true },
  });
};

export async function getUserBookings(userId: string): Promise<Booking[]> {
  const bookings = await prisma.booking.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: { room: true },
  });

  return bookings.map(booking => ({
    _id: booking.id,
    hotelRoom: {
      _id: booking.room.id,
      name: booking.room.name,
      slug: { current: booking.room.slug },
      price: booking.room.price,
    },
    checkinDate: booking.checkinDate.toISOString(),
    checkoutDate: booking.checkoutDate.toISOString(),
    numberOfDays: booking.numberOfDays,
    adults: booking.adults,
    children: booking.children,
    totalPrice: booking.totalPrice,
    discount: booking.discount,
  }));
}

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------

export async function getUserData(userId: string): Promise<User | null> {
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user) return null;

  return {
    _id: user.id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
    about: user.about,
    _createdAt: user.createdAt.toISOString(),
    image: user.image ?? '',
  };
}

// ---------------------------------------------------------------------------
// Reviews
// ---------------------------------------------------------------------------

export async function checkReviewExists(
  userId: string,
  hotelRoomId: string
): Promise<null | { _id: string }> {
  const review = await prisma.review.findUnique({
    where: { userId_roomId: { userId, roomId: hotelRoomId } },
    select: { id: true },
  });

  return review ? { _id: review.id } : null;
}

export const updateReview = async ({
  reviewId,
  reviewText,
  userRating,
}: UpdateReviewDto) => {
  return prisma.review.update({
    where: { id: reviewId },
    data: { text: reviewText, userRating },
  });
};

export const createReview = async ({
  hotelRoomId,
  reviewText,
  userId,
  userRating,
}: CreateReviewDto) => {
  return prisma.review.create({
    data: {
      userId,
      roomId: hotelRoomId,
      userRating,
      text: reviewText,
    },
  });
};

export async function getRoomReviews(roomId: string): Promise<Review[]> {
  const reviews = await prisma.review.findMany({
    where: { roomId },
    orderBy: { createdAt: 'desc' },
    include: { user: { select: { name: true } } },
  });

  return reviews.map(review => ({
    _id: review.id,
    text: review.text,
    user: { name: review.user.name },
    userRating: review.userRating,
    _createdAt: review.createdAt,
  }));
}
