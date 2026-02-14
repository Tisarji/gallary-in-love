"use client";

import React from 'react';
import { MonthCard } from './MonthCard';
import { memories } from '../data/memories';
import { HeartFilled } from '@ant-design/icons';

export const Timeline: React.FC = () => {
  return (
    <div className="py-8 md:py-16 px-4 max-w-5xl mx-auto">
      <div className="flex flex-col gap-8 md:gap-20 relative">
          {/* Vertical Line for Desktop/Tablet - Dashed and Elegant */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px border-l-2 border-dashed border-teal-200 hidden md:block -translate-x-1/2"></div>
        
        {memories.map((memory, index) => (
          <div 
            key={`${memory.month}-${memory.year}`}
            className={`flex flex-col md:flex-row items-center w-full group ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
            }`}
          >
             {/* Date/Label on the opposite side for Desktop */}
             <div className="hidden md:flex flex-1 justify-center items-center p-12 transition-opacity duration-500 opacity-60 group-hover:opacity-100">
                <div className={`text-right w-full ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                     <span className="font-serif text-6xl text-teal-100/50 font-bold select-none absolute top-1/2 -translate-y-1/2 scale-150 z-0 opacity-20 pointer-events-none">
                        {index + 1}
                     </span>
                </div>
             </div>

             {/* Connector Heart Icon */}
             <div className="hidden md:flex z-10 w-12 h-12 rounded-full bg-white shadow-md shrink-0 mx-auto items-center justify-center border border-teal-100 relative">
                <div className="absolute inset-0 bg-teal-50 rounded-full animate-ping opacity-20"></div>
                <HeartFilled className="text-teal-400 text-xl" />
             </div>

            {/* Card Content */}
            <div className="flex-1 w-full p-2 md:p-8 transform transition-all duration-500 hover:scale-[1.02]">
                 <MonthCard memory={memory} />
            </div>
          </div>
        ))}
        
        {/* End of Timeline Decoration */}
        <div className="hidden md:flex absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full flex-col items-center pt-8">
            <div className="w-2 h-2 rounded-full bg-teal-300 mb-2"></div>
            <div className="w-1 h-1 rounded-full bg-teal-200 mb-2"></div>
            <HeartFilled className="text-teal-300 text-2xl animate-bounce" />
        </div>
      </div>
    </div>
  );
};
