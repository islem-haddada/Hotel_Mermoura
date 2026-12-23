'use client';

import { FC } from 'react';
import Image from 'next/image';

import CountUpNumber from '../CountUpNumber/CountUpNumber';

type Props = {
  heading1: React.ReactNode;
  section2: React.ReactNode;
};

const stats = [
  { label: 'Basic Room', endValue: 50 },
  { label: 'Luxury Room', endValue: 120 },
  { label: 'Suite', endValue: 60 },
];

const ClientComponent: FC<Props> = props => {
  const { heading1, section2 } = props;

  return (
    <section className='relative overflow-hidden'>
      {/* Background imagery with overlay for contrast */}
      <div className='absolute inset-0'>
        <Image
          src='/images/hero-1.jpeg'
          alt=''
          aria-hidden='true'
          fill
          priority
          className='object-cover'
        />
        <div className='img-overlay' />
        <div className='absolute inset-0 bg-black/30' />
      </div>

      <div className='relative flex flex-col md:flex-row px-4 items-center gap-12 container mx-auto py-16 md:py-24'>
        <div className='py-6 h-full w-full md:w-1/2'>
          {heading1}

          <div className='flex justify-between mt-14 max-w-md rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-6 py-5'>
            {stats.map(stat => (
              <div
                key={stat.label}
                className='flex gap-2 flex-col items-center justify-center'
              >
                <p className='text-xs lg:text-base text-white/80 text-center'>
                  {stat.label}
                </p>
                <div className='text-white'>
                  <CountUpNumber duration={5000} endValue={stat.endValue} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {section2}
      </div>
    </section>
  );
};

export default ClientComponent;
