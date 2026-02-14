import React from 'react';
import { Timeline } from './components/Timeline';
import { HeartFilled } from '@ant-design/icons';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center text-center px-4 relative pt-32 md:pt-20">
         {/* Decorative Background Elements */}
         <div className="absolute top-20 left-10 w-64 h-64 bg-teal-200/20 rounded-full blur-3xl animate-pulse"></div>
         <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="glass-card p-12 rounded-[3rem] border-white/60 shadow-xl max-w-3xl relative z-10 backdrop-blur-xl">
            <div className="mb-6 animate-bounce">
                <HeartFilled className="text-teal-400 text-4xl" />
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl text-teal-800 mb-6 leading-tight glass-text">
            Our Love Gallery
            </h1>
            
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent mx-auto mb-8"></div>
            
            <p className="text-xl md:text-2xl text-teal-700/80 font-light font-sans max-w-xl mx-auto leading-relaxed">
            Every moment with you is a memory I treasure.
            <br />
            <span className="text-sm uppercase tracking-[0.2em] text-teal-500 mt-4 block font-bold">
                Since May 29, 2025
            </span>
            </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="pb-32 px-2 md:px-0">
        <Timeline />
      </section>
      
      {/* Footer */}
      <footer className="text-center py-12 text-teal-800/60 text-sm font-serif">
        <p className="mb-2">Forever & Always</p>
        <p className="text-xs font-sans tracking-widest text-teal-400">MADE WITH ❤️ FOR YOU</p>
      </footer>
    </main>
  );
}
