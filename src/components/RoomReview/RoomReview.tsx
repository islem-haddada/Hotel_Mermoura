import axios from 'axios';
import { FC } from 'react';
import useSWR from 'swr';

import { Review } from '@/models/review';
import Rating from '../Rating/Rating';

const RoomReview: FC<{ roomId: string }> = ({ roomId }) => {
  const fetchRoomReviews = async () => {
    const { data } = await axios.get<Review[]>(`/api/room-reviews/${roomId}`);
    return data;
  };

  const {
    data: roomReviews,
    error,
    isLoading,
  } = useSWR(`/api/room-reviews/${roomId}`, fetchRoomReviews);

  if (error || (typeof roomReviews === 'undefined' && !isLoading)) {
    return (
      <p className='text-sm text-gray-500 dark:text-gray-400'>
        No reviews yet. Be the first to review this room.
      </p>
    );
  }

  if (!isLoading && (!roomReviews || roomReviews.length === 0)) {
    return (
      <p className='text-sm text-gray-500 dark:text-gray-400'>
        No reviews yet. Be the first to review this room.
      </p>
    );
  }

  return (
    <>
      {roomReviews &&
        roomReviews.map(review => (
          <div
            className='bg-gray-100 dark:bg-gray-900 p-4 rounded-lg'
            key={review._id}
          >
            <div className='font-semibold mb-2 flex'>
              <p>{review.user.name}</p>
              <div className='ml-4 flex items-center text-tertiary-light text-lg'>
                <Rating rating={review.userRating} />
              </div>
            </div>

            <p>{review.text}</p>
          </div>
        ))}
    </>
  );
};

export default RoomReview;
