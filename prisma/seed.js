/* eslint-disable @typescript-eslint/no-var-requires */
// Seeds the PostgreSQL database with demo rooms and users.
// Run with: npx prisma db seed
const { PrismaClient } = require('@prisma/client');
const argon2 = require('argon2');

const prisma = new PrismaClient();

const images = [
  '/images/hero-1.jpeg',
  '/images/hero-2.jpeg',
  '/images/hero-3.jpeg',
];

const roomImages = () => images.map((url, index) => ({ _key: `room-image-${index}`, url }));

const rooms = [
  {
    name: 'Deluxe Room',
    slug: 'deluxe-room',
    description:
      'A bright and spacious deluxe room featuring a king size bed, a work desk and a stunning view of the gardens. Perfect for couples and business travelers looking for comfort and style.',
    type: 'Luxury',
    price: 120,
    discount: 10,
    dimension: '32 m²',
    numberOfBeds: 2,
    isFeatured: true,
    specialNote:
      'Enjoy a complimentary breakfast buffet when you book directly through our website.',
    coverImage: images[0],
    images: roomImages(),
    offeredAmenities: [
      { _key: 'amenity-1', amenity: 'Free Wi-Fi', icon: 'fa-wifi' },
      { _key: 'amenity-2', amenity: 'Smart TV', icon: 'fa-tv' },
      { _key: 'amenity-3', amenity: 'Coffee Maker', icon: 'fa-mug-hot' },
      { _key: 'amenity-4', amenity: 'Room Service', icon: 'fa-bell-concierge' },
    ],
  },
  {
    name: 'Standard Room',
    slug: 'standard-room',
    description:
      'Our cozy standard room offers everything you need for a relaxing stay: a comfortable double bed, a private bathroom and fast free Wi-Fi throughout your visit.',
    type: 'Basic',
    price: 75,
    discount: 0,
    dimension: '22 m²',
    numberOfBeds: 1,
    isFeatured: false,
    specialNote: 'Ideal for solo travelers and short city breaks.',
    coverImage: images[1],
    images: roomImages(),
    offeredAmenities: [
      { _key: 'amenity-1', amenity: 'Free Wi-Fi', icon: 'fa-wifi' },
      { _key: 'amenity-2', amenity: 'Smart TV', icon: 'fa-tv' },
      { _key: 'amenity-3', amenity: 'Air Conditioning', icon: 'fa-snowflake' },
    ],
  },
  {
    name: 'Penthouse Suite',
    slug: 'penthouse-suite',
    description:
      'Our luxury penthouse suite spans two floors with a private terrace, panoramic windows and a living area designed for absolute indulgence. The ultimate Mermoura experience.',
    type: 'Suite',
    price: 340,
    discount: 15,
    dimension: '65 m²',
    numberOfBeds: 3,
    isFeatured: false,
    specialNote: 'Includes a private butler and airport transfer service.',
    coverImage: images[2],
    images: roomImages(),
    offeredAmenities: [
      { _key: 'amenity-1', amenity: 'Free Wi-Fi', icon: 'fa-wifi' },
      { _key: 'amenity-2', amenity: 'Smart TV', icon: 'fa-tv' },
      { _key: 'amenity-3', amenity: 'Jacuzzi', icon: 'fa-hot-tub-person' },
      { _key: 'amenity-4', amenity: 'Room Service', icon: 'fa-bell-concierge' },
      { _key: 'amenity-5', amenity: 'Mini Bar', icon: 'fa-martini-glass' },
    ],
  },
  {
    name: 'Family Room',
    slug: 'family-room',
    description:
      'A warm and welcoming family room with two queen beds, plenty of storage and a playful corner for the kids. Located just steps away from the pool.',
    type: 'Basic',
    price: 150,
    discount: 5,
    dimension: '38 m²',
    numberOfBeds: 2,
    isFeatured: false,
    specialNote: 'Children under 12 stay free when sharing with parents.',
    coverImage: images[1],
    images: roomImages(),
    offeredAmenities: [
      { _key: 'amenity-1', amenity: 'Free Wi-Fi', icon: 'fa-wifi' },
      { _key: 'amenity-2', amenity: 'Smart TV', icon: 'fa-tv' },
      { _key: 'amenity-3', amenity: 'Extra Space', icon: 'fa-expand' },
    ],
  },
];

async function main() {
  console.log('Seeding database...');

  // Rooms (idempotent: replace by slug)
  for (const room of rooms) {
    await prisma.room.upsert({
      where: { slug: room.slug },
      update: room,
      create: room,
    });
  }

  // Demo guest account
  const guestPassword = await argon2.hash('demo12345');
  await prisma.user.upsert({
    where: { email: 'guest@hotelmermoura.com' },
    update: {},
    create: {
      name: 'Guest User',
      email: 'guest@hotelmermoura.com',
      password: guestPassword,
      image: '/images/hero-2.jpeg',
      about:
        'Demo account — book rooms, track your stays and rate your experience.',
    },
  });

  // Admin account
  const adminPassword = await argon2.hash('admin12345');
  await prisma.user.upsert({
    where: { email: 'admin@hotelmermoura.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@hotelmermoura.com',
      password: adminPassword,
      isAdmin: true,
      image: '/images/hero-3.jpeg',
      about: 'Hotel administrator.',
    },
  });

  const roomCount = await prisma.room.count();
  const userCount = await prisma.user.count();
  console.log(`Done: ${roomCount} rooms, ${userCount} users.`);
  console.log('Login -> guest@hotelmermoura.com / demo12345');
}

main()
  .catch(error => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
