'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import useSWR from 'swr';

import { Room } from '@/models/room';
import Search from '@/components/Search/Search';
import RoomCard from '@/components/RoomCard/RoomCard';

const Rooms = () => {
  const [roomTypeFilter, setRoomTypeFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const searchParams = useSearchParams();

  useEffect(() => {
    const searchQuery = searchParams.get('searchQuery');
    const roomType = searchParams.get('roomType');

    if (roomType) setRoomTypeFilter(roomType);
    if (searchQuery) setSearchQuery(searchQuery);
  }, [searchParams]);

  async function fetchData() {
    const response = await fetch('/api/rooms');
    if (!response.ok) throw new Error('Cannot fetch rooms');
    return (await response.json()) as Room[];
  }

  const { data, error, isLoading } = useSWR('get/hotelRooms', fetchData);

  if (error) {
    return (
      <div className='container mx-auto px-4 py-24 text-center'>
        <p className='text-gray-500 dark:text-gray-400'>
          Could not load rooms. Please try again later.
        </p>
      </div>
    );
  }

  const filterRooms = (rooms: Room[]) => {
    return rooms.filter(room => {
      // Apply room type filter

      if (
        roomTypeFilter &&
        roomTypeFilter.toLowerCase() !== 'all' &&
        room.type.toLowerCase() !== roomTypeFilter.toLowerCase()
      ) {
        return false;
      }

      //   Apply search query filter
      if (
        searchQuery &&
        !room.name.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      return true;
    });
  };

  const filteredRooms = filterRooms(data || []);

  return (
    <div className='container mx-auto px-4 pt-10 pb-16'>
      <div className='text-center mb-10'>
        <h1 className='font-heading !text-3xl md:!text-4xl mb-3'>
          Our Rooms &amp; Suites
        </h1>
        <p className='text-gray-600 dark:text-gray-300 max-w-xl mx-auto'>
          Hand-picked rooms designed for comfort, style and unforgettable
          stays.
        </p>
      </div>

      <Search
        roomTypeFilter={roomTypeFilter}
        searchQuery={searchQuery}
        setRoomTypeFilter={setRoomTypeFilter}
        setSearchQuery={setSearchQuery}
      />

      {isLoading && (
        <div className='flex justify-center py-24'>
          <div className='w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin' />
        </div>
      )}

      <div className='flex mt-14 justify-center md:justify-start gap-x-6 gap-y-10 flex-wrap'>
        {filteredRooms.map(room => (
          <RoomCard key={room._id} room={room} />
        ))}

        {!isLoading && filteredRooms.length === 0 && (
          <div className='text-center w-full py-16'>
            <p className='text-lg text-gray-500 dark:text-gray-400'>
              No rooms match your search.
            </p>
            <button
              onClick={() => {
                setRoomTypeFilter('');
                setSearchQuery('');
              }}
              className='btn-outline mt-6'
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Rooms;
