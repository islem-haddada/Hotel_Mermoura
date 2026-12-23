'use client';

import { FC } from 'react';
import Image from 'next/image';

import { Room } from '@/models/room';
import Link from 'next/link';

type Props = {
  featuredRoom: Room;
};

const FeaturedRoom: FC<Props> = props => {
  const { featuredRoom } = props;

  return (
    <section className='flex md:flex-row flex-col px-4 py-10 items-center gap-12 container mx-auto'>
      <div className='md:grid gap-8 grid-cols-1'>
        <div className='rounded-2xl overflow-hidden h-48 mb-4 md:mb-0'>
          <Image
            src={featuredRoom.coverImage.url}
            alt={featuredRoom.name}
            width={300}
            height={300}
            className='img scale-animation'
          />
        </div>
        <div className='grid grid-cols-2 gap-8 h-48'>
          {featuredRoom.images.slice(1, 3).map(image => (
            <div key={image._key} className='rounded-2xl overflow-hidden'>
              <Image
                src={image.url}
                alt={image._key}
                width={300}
                height={300}
                className='img scale-animation'
              />
            </div>
          ))}
        </div>
      </div>

      <div className='md:py-10 md:w-1/2 text-left'>
        <span className='inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-semibold tracking-wide mb-5'>
          Featured Room
        </span>

        <h3 className='font-heading !text-3xl md:!text-5xl mb-6'>
          {featuredRoom.name}
        </h3>

        <p className='font-normal max-w-md text-gray-600 dark:text-gray-300 leading-relaxed'>
          {featuredRoom.description}
        </p>

        <div className='flex flex-col md:flex-row md:items-end justify-between mt-8'>
          <div className='flex mb-5 md:mb-0'>
            <div className='flex gap-2 flex-col items-center justify-center mr-8'>
              <p className='text-xs lg:text-base text-gray-500 dark:text-gray-400 text-center'>
                Start From
              </p>
              <p className='font-bold text-2xl xl:text-4xl text-primary'>
                $ {featuredRoom.price}
              </p>
            </div>
            <div className='flex gap-2 flex-col items-center justify-center'>
              <p className='text-xs lg:text-base text-gray-500 dark:text-gray-400 text-center'>
                Discount
              </p>
              <p className='font-bold text-2xl xl:text-4xl text-tertiary-dark'>
                {featuredRoom.discount}%
              </p>
            </div>
          </div>

          <Link
            href={`/rooms/${featuredRoom.slug.current}`}
            className='btn-outline'
          >
            More Details
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRoom;
