'use client';

import { useRouter } from 'next/navigation';
import { ChangeEvent, FC } from 'react';

type Props = {
  roomTypeFilter: string;
  searchQuery: string;
  setRoomTypeFilter: (value: string) => void;
  setSearchQuery: (value: string) => void;
};

const Search: FC<Props> = ({
  roomTypeFilter,
  searchQuery,
  setRoomTypeFilter,
  setSearchQuery,
}) => {
  const router = useRouter();

  const handleRoomTypeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setRoomTypeFilter(event.target.value);
  };

  const handleSearchQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleFilterClick = () => {
    router.push(`/rooms?roomType=${roomTypeFilter}&searchQuery=${searchQuery}`);
  };

  return (
    <section className='card !rounded-2xl px-4 py-6 md:py-7'>
      <div className='container mx-auto flex gap-4 flex-wrap justify-between items-end'>
        <div className='w-full md:w-1/3 lg:w-auto mb-4 md:mb-0'>
          <label
            htmlFor='roomType'
            className='block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300'
          >
            Room Type
          </label>
          <div className='relative'>
            <select
              id='roomType'
              value={roomTypeFilter}
              onChange={handleRoomTypeChange}
              className='w-full px-4 py-3 capitalize rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all'
            >
              <option value='All'>All</option>
              <option value='Basic'>Basic</option>
              <option value='Luxury'>Luxury</option>
              <option value='Suite'>Suite</option>
            </select>
          </div>
        </div>

        <div className='w-full md:w-1/3 lg:w-auto mb-4 md:mb-0'>
          <label
            htmlFor='search'
            className='block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300'
          >
            Search
          </label>
          <input
            type='search'
            id='search'
            placeholder='Search rooms...'
            className='w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all placeholder:text-gray-400'
            value={searchQuery}
            onChange={handleSearchQueryChange}
          />
        </div>

        <button
          className='btn-primary !px-10 !py-3.5'
          type='button'
          onClick={handleFilterClick}
        >
          Search
        </button>
      </div>
    </section>
  );
};

export default Search;
