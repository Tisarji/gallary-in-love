"use client";

import React, { useState } from 'react';
import { Card, Carousel, Image, Modal, Button } from 'antd';
import { Memory } from '../data/memories';
import { MinimalFlower2 } from './Flowers';
import { ArrowsAltOutlined } from '@ant-design/icons';

// Use standard HTML tags with Tailwind for better font control than Antd Typography
interface MonthCardProps {
  memory: Memory;
}

export const MonthCard: React.FC<MonthCardProps> = ({ memory }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const renderMedia = (item: { type: 'image' | 'video'; path: string }, index: number, isFull: boolean = false) => {
    const heightClass = isFull ? "h-[60vh]" : "h-80 md:h-96";
    
    if (item.type === 'video') {
      return (
        <div key={index} className={`${heightClass} w-full relative bg-black flex justify-center items-center overflow-hidden`}>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            src={item.path}
          />
        </div>
      );
    }
    return (
      <div key={index} className={`${heightClass} w-full relative overflow-hidden group`}>
        <Image
          alt={`${memory.month} - ${index}`}
          src={item.path}
          className="object-cover w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-105"
          preview={false} // Disable default preview in card, enable in modal if needed or just use modal
        />
      </div>
    );
  };

  return (
    <>
    <div 
        className="glass-card rounded-[2rem] overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 w-full max-w-sm md:max-w-md mx-auto md:my-0 cursor-pointer group"
        onClick={showModal}
    >
      <div className="h-80 md:h-96 overflow-hidden relative">
          {memory.media.length > 1 ? (
             <Carousel 
                autoplay
                effect="fade"
                autoplaySpeed={5000}
                draggable 
                arrows 
                infinite={true}
                className="bg-teal-50/50"
             >
                {memory.media.map((item, index) => renderMedia(item, index))}
             </Carousel>
          ) : (
            renderMedia(memory.media[0], 0)
          )}
           
           {/* Overlay hint */}
           <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <span className="text-white bg-white/20 backdrop-blur-md px-4 py-2 rounded-full font-serif italic flex items-center gap-2">
                    <ArrowsAltOutlined /> Open Memory
                </span>
           </div>
      </div>

      <div className="flex flex-col items-center text-center p-6 md:p-8 bg-gradient-to-b from-white/60 to-white/90 relative">
        <div className="absolute right-4 top-4 opacity-30 animate-sway">
            <MinimalFlower2 color="#0d9488" size={32} />
        </div>
        <h3 className="font-serif text-3xl md:text-5xl text-teal-800 mb-4 glass-text tracking-wide font-normal drop-shadow-sm flex items-center justify-center gap-2">
          {memory.month} <span className="text-teal-600/60 font-serif text-3xl md:text-5xl italic px-2">{memory.year}</span>
        </h3>        
        <div className="relative">
            <p className="text-gray-700 text-lg leading-relaxed font-normal font-sans max-w-xs mx-auto line-clamp-3">
            {memory.description}
            </p>
            <span className="text-teal-600 text-sm font-bold mt-2 block opacity-60 hover:opacity-100 transition-opacity">
                Read more...
            </span>
        </div>
      </div>
    </div>

    {/* Full View Modal */}
    <Modal
        title={null}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={800}
        centered
        className="glass-modal"
        closeIcon={<span className="text-teal-800 bg-white/50 rounded-full p-2 hover:bg-white/80 transition-colors">✕</span>}
    >
        <div className="flex flex-col md:flex-row bg-white/95 h-[85vh] md:h-[80vh] w-full overflow-hidden rounded-[2rem]">
            {/* Media Section */}
            <div className="w-full md:w-1/2 bg-black/5 relative h-[50vh] md:h-full flex-shrink-0">
                 {memory.media.length > 1 ? (
                    <Carousel 
                        autoplay
                        effect="fade"
                        autoplaySpeed={5000}
                        draggable 
                        arrows 
                        infinite={true}
                        dots={false}
                        className="h-full"
                    >
                        {memory.media.map((item, index) => renderMedia(item, index, true))}
                    </Carousel>
                ) : (
                    renderMedia(memory.media[0], 0, true)
                )}
            </div>

            {/* Content Section */}
            <div className="w-full md:w-1/2 flex flex-col bg-white h-[35vh] md:h-full relative">
                 {/* Scrollable Description */}
                 <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
                     <p className="text-gray-700 text-base md:text-lg leading-relaxed font-normal font-sans text-left pb-8">
                        {memory.description}
                     </p>
                 </div>
            </div>
        </div>
    </Modal>
    </>
  );
};
