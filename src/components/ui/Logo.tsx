import React from 'react';
import { CircleCheck } from 'lucide-react';

export default function Logo() {
  return (
    <div
      className='
      flex items-center
      text-xl lg:text-2xl font-bold
      text-green-600 hover:text-green-700
      transition-colors duration-200
    '
    >
      SCH
      <CircleCheck
        className='
        size-4.5 lg:size-5
        stroke-3 lg:stroke-[3.5]
        mt-0.5 lg:mt-1
      '
      />
      .
    </div>
  );
}
