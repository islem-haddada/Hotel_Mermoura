import { Room } from '@/models/room';
import { User } from '@/models/user';

/**
 * Fallback data used when no Sanity backend is configured
 * (NEXT_PUBLIC_SANITY_PROJECT_ID is missing or set to "placeholder").
 * This keeps every page rendering instead of crashing with a 500.
 */

const images = ['/images/hero-1.jpeg', '/images/hero-2.jpeg', '/images/hero-3.jpeg'];

// Each room gets its OWN array — sharing one array across rooms would let
// components that mutate it (e.g. splice) corrupt every other room's gallery.
const createRoomImages = () =>
  images.map((url, index) => ({
    _key: `room-image-${index}`,
    url,
  }));

export const mockRooms: Room[] = [
  {
    _id: 'mock-room-deluxe',
    coverImage: { url: images[0] },
    description:
      'A bright and spacious deluxe room featuring a king size bed, a work desk and a stunning view of the gardens. Perfect for couples and business travelers looking for comfort and style.',
    dimension: '32 m²',
    discount: 10,
    images: createRoomImages(),
    isBooked: false,
    isFeatured: true,
    name: 'Deluxe Room',
    numberOfBeds: 2,
    offeredAmenities: [
      { _key: 'amenity-1', amenity: 'Free Wi-Fi', icon: 'fa-wifi' },
      { _key: 'amenity-2', amenity: 'Smart TV', icon: 'fa-tv' },
      { _key: 'amenity-3', amenity: 'Coffee Maker', icon: 'fa-mug-hot' },
      { _key: 'amenity-4', amenity: 'Room Service', icon: 'fa-bell-concierge' },
    ],
    price: 120,
    slug: { _type: 'slug', current: 'deluxe-room' },
    specialNote:
      'Enjoy a complimentary breakfast buffet when you book directly through our website.',
    type: 'Luxury',
  },
  {
    _id: 'mock-room-standard',
    coverImage: { url: images[1] },
    description:
      'Our cozy standard room offers everything you need for a relaxing stay: a comfortable double bed, a private bathroom and fast free Wi-Fi throughout your visit.',
    dimension: '22 m²',
    discount: 0,
    images: createRoomImages(),
    isBooked: false,
    isFeatured: false,
    name: 'Standard Room',
    numberOfBeds: 1,
    offeredAmenities: [
      { _key: 'amenity-1', amenity: 'Free Wi-Fi', icon: 'fa-wifi' },
      { _key: 'amenity-2', amenity: 'Smart TV', icon: 'fa-tv' },
      { _key: 'amenity-3', amenity: 'Air Conditioning', icon: 'fa-snowflake' },
    ],
    price: 75,
    slug: { _type: 'slug', current: 'standard-room' },
    specialNote: 'Ideal for solo travelers and short city breaks.',
    type: 'Basic',
  },
  {
    _id: 'mock-room-penthouse',
    coverImage: { url: images[2] },
    description:
      'Our luxury penthouse suite spans two floors with a private terrace, panoramic windows and a living area designed for absolute indulgence. The ultimate Mermoura experience.',
    dimension: '65 m²',
    discount: 15,
    images: createRoomImages(),
    isBooked: false,
    isFeatured: false,
    name: 'Penthouse Suite',
    numberOfBeds: 3,
    offeredAmenities: [
      { _key: 'amenity-1', amenity: 'Free Wi-Fi', icon: 'fa-wifi' },
      { _key: 'amenity-2', amenity: 'Smart TV', icon: 'fa-tv' },
      { _key: 'amenity-3', amenity: 'Jacuzzi', icon: 'fa-hot-tub-person' },
      { _key: 'amenity-4', amenity: 'Room Service', icon: 'fa-bell-concierge' },
      { _key: 'amenity-5', amenity: 'Mini Bar', icon: 'fa-martini-glass' },
    ],
    price: 340,
    slug: { _type: 'slug', current: 'penthouse-suite' },
    specialNote: 'Includes a private butler and airport transfer service.',
    type: 'Suite',
  },
  {
    _id: 'mock-room-family',
    coverImage: { url: images[1] },
    description:
      'A warm and welcoming family room with two queen beds, plenty of storage and a playful corner for the kids. Located just steps away from the pool.',
    dimension: '38 m²',
    discount: 5,
    images: createRoomImages(),
    isBooked: false,
    isFeatured: false,
    name: 'Family Room',
    numberOfBeds: 2,
    offeredAmenities: [
      { _key: 'amenity-1', amenity: 'Free Wi-Fi', icon: 'fa-wifi' },
      { _key: 'amenity-2', amenity: 'Smart TV', icon: 'fa-tv' },
      { _key: 'amenity-3', amenity: 'Extra Space', icon: 'fa-expand' },
    ],
    price: 150,
    slug: { _type: 'slug', current: 'family-room' },
    specialNote: 'Children under 12 stay free when sharing with parents.',
    type: 'Basic',
  },
];

export const mockFeaturedRoom: Room =
  mockRooms.find(room => room.isFeatured) ?? mockRooms[0];

export const mockUser: User = {
  _id: 'mock-user',
  name: 'Guest User',
  email: 'guest@hotelmermoura.com',
  isAdmin: false,
  about:
    'Demo profile — this account works without a backend. Connect Sanity to use your real account.',
  _createdAt: '2024-01-15T10:00:00.000Z',
  image: '/images/hero-2.jpeg',
};
