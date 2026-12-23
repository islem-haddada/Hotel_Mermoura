import Image from 'next/image';

export const heading1 = (
  <div className='relative z-10 max-w-2xl'>
    <span className='inline-block px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs md:text-sm font-medium tracking-wide mb-6'>
      Guelma, Algeria — Since 1998
    </span>

    <h1 className='font-heading mb-6 text-white drop-shadow-sm'>
      Explore Our Exquisite Hotel
    </h1>

    <p className='text-white/85 text-base md:text-lg mb-10 max-w-lg leading-relaxed'>
      Experience an Exquisite Hotel Immersed in Rich History and Timeless
      Elegance.
    </p>

    <div className='flex flex-wrap gap-4'>
      <a href='/rooms' className='btn-primary'>
        Get Started
      </a>
      <a href='#contact' className='btn-outline border-white text-white hover:bg-white hover:text-black'>
        Contact Us
      </a>
    </div>
  </div>
);

export const section2 = (
  <div className='md:grid hidden gap-6 grid-cols-1 relative z-10'>
    <div className='rounded-3xl overflow-hidden h-48 shadow-2xl ring-1 ring-white/20'>
      <Image
        src='/images/hero-1.jpeg'
        alt='Luxury hotel suite'
        width={300}
        height={300}
        className='img scale-animation'
      />
    </div>

    <div className='grid grid-cols-2 gap-6 h-48'>
      <div className='rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/20'>
        <Image
          src='/images/hero-2.jpeg'
          alt='Hotel lobby'
          width={300}
          height={300}
          className='img scale-animation'
        />
      </div>
      <div className='rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/20'>
        <Image
          src='/images/hero-3.jpeg'
          alt='Hotel pool'
          width={300}
          height={300}
          className='img scale-animation'
        />
      </div>
    </div>
  </div>
);
