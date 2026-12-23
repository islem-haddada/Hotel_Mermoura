import { FC } from 'react';
import Image from 'next/image';

import { Room } from '@/models/room';
import Link from 'next/link';

type Props = {
  room: Room;
};

const RoomCard: FC<Props> = props => {
  const {
    room: { coverImage, name, price, type, description, slug, isBooked },
  } = props;

  return (
    <div className='card group w-full max-w-sm mx-auto md:mx-0 overflow-hidden text-black dark:text-white'>
      <div className='relative h-60 overflow-hidden'>
        <Image
          src={coverImage.url}
          alt={name}
          width={400}
          height={400}
          className='img transition-transform duration-700 group-hover:scale-110'
        />

        {isBooked && (
          <span className='absolute top-3 left-3 bg-black/70 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm'>
            Booked
          </span>
        )}

        <span className='absolute top-3 right-3 bg-primary/90 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm'>
          {type}
        </span>
      </div>

      <div className='p-5'>
        <div className='flex justify-between items-baseline gap-3'>
          <p className='text-lg font-semibold truncate'>{name}</p>
          <p className='text-lg font-bold text-primary whitespace-nowrap'>
            $ {price}
            <span className='text-xs font-normal text-gray-500'> /night</span>
          </p>
        </div>

        <p className='pt-1 text-xs text-gray-500 dark:text-gray-400'>
          {type} Room
        </p>

        <p className='pt-3 pb-5 text-sm text-gray-600 dark:text-gray-300 leading-relaxed'>
          {description.length > 100
            ? `${description.slice(0, 100)}...`
            : description}
        </p>

        <Link
          href={`/rooms/${slug.current}`}
          className='bg-primary inline-block text-center w-full py-3.5 rounded-xl text-white font-semibold hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300'
        >
          {isBooked ? 'VIEW ROOM' : 'BOOK NOW'}
        </Link>
      </div>
    </div>
  );
};

export default RoomCard;
