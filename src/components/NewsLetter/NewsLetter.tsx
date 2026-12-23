'use client';

import { FormEvent, useState } from 'react';
import toast from 'react-hot-toast';

const NewsLetter = () => {
  const [email, setEmail] = useState('');

  const subscribeHandler = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      return toast.error('Please enter your email');
    }

    toast.success('Thanks for subscribing!');
    setEmail('');
  };

  return (
    <section className='container mx-auto px-4'>
      <form
        onSubmit={subscribeHandler}
        className='bg-primary text-white px-4 rounded-xl md:rounded-[30px] flex flex-col justify-center items-center py-6 md:py-24'
      >
        <p className='md:font-semibold text-lg md:text-xl text-center mb-3'>
          Explore More About Our Hotel
        </p>
        <h6 className='md:font-semibold font-medium text-2xl md:text-3xl lg:text-5xl text-center'>
          Sign Up for Our Newsletter
        </h6>

        <div className='flex-col justify-center w-full md:flex-row flex pt-12'>
          <input
            type='email'
            placeholder='Your email'
            value={email}
            onChange={event => setEmail(event.target.value)}
            className='bg-[#026057] h-11 md:h-16 mb-2 md:mb-0 rounded-xl pl-6 md:mr-5 md:w-[452px] text-white placeholder:text-white focus:outline-none'
          />
          <button type='submit' className='btn-tertiary'>
            Subscribe
          </button>
        </div>
      </form>
    </section>
  );
};

export default NewsLetter;
