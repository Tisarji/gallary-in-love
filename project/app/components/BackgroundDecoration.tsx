"use client";

import React from 'react';
import { MinimalFlower1, MinimalFlower2, FloatingPetal } from './Flowers';

export const BackgroundDecoration: React.FC = () => {
    // Generate random positions for floating elements
    // In a real app we might use a fixed seed or just CSS to avoid hydration mismatch
    // For simplicity, we'll use a fixed set of decorations relative to viewport
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Floating Petals/Flowers */}
        <div className="absolute left-[10%] bottom-[-10%] animate-float" style={{ animationDuration: '15s', animationDelay: '0s' }}>
            <MinimalFlower2 color="#99f6e4" size={40} />
        </div>
        <div className="absolute left-[30%] bottom-[-10%] animate-float" style={{ animationDuration: '18s', animationDelay: '2s' }}>
            <FloatingPetal color="#ccfbf1" size={30} />
        </div>
        <div className="absolute left-[70%] bottom-[-10%] animate-float" style={{ animationDuration: '20s', animationDelay: '5s' }}>
             <MinimalFlower1 color="#99f6e4" size={50} />
        </div>
        <div className="absolute left-[90%] bottom-[-10%] animate-float" style={{ animationDuration: '12s', animationDelay: '1s' }}>
             <FloatingPetal color="#ccfbf1" size={25} />
        </div>
         <div className="absolute left-[50%] bottom-[-10%] animate-float" style={{ animationDuration: '25s', animationDelay: '8s' }}>
             <MinimalFlower2 color="#5eead4" size={35} />
        </div>

        {/* Static Decorative Flowers in corners */}
        <div className="absolute top-0 right-0 opacity-20 transform translate-x-1/2 -translate-y-1/2">
             <MinimalFlower1 color="#0f766e" size={300} />
        </div>
        <div className="absolute bottom-0 left-0 opacity-10 transform -translate-x-1/3 translate-y-1/3 rotate-45">
             <MinimalFlower1 color="#0f766e" size={400} />
        </div>
    </div>
  );
};
