import React from 'react';

interface FlowerProps {
  className?: string;
  color?: string;
  size?: number;
}

export const MinimalFlower1: React.FC<FlowerProps> = ({ className, color = "currentColor", size = 24 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path d="M12 8C12 8 10 2 6 2C2 2 2 8 6 8C2 8 2 14 6 14C10 14 12 8 12 8Z" fill={color} fillOpacity="0.4"/>
    <path d="M12 8C12 8 14 2 18 2C22 2 22 8 18 8C22 8 22 14 18 14C14 14 12 8 12 8Z" fill={color} fillOpacity="0.4"/>
    <path d="M12 8C12 8 6 8 6 12C6 16 12 16 12 16C12 16 18 16 18 12C18 8 12 8 12 8Z" fill={color} fillOpacity="0.4"/>
    <path d="M12 8C12 8 6 8 6 4C6 0 12 0 12 4C12 0 18 0 18 4C18 8 12 8 12 8Z" fill={color} fillOpacity="0.4" transform="rotate(90 12 8)"/>
    <circle cx="12" cy="8" r="1.5" fill={color} />
    <path d="M12 16V22" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 18C12 18 10 19 9 21" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 18C12 18 14 19 15 21" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const MinimalFlower2: React.FC<FlowerProps> = ({ className, color = "currentColor", size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 2C13.5 4.5 15.5 5.5 18 6C15.5 6.5 13.5 7.5 12 10C10.5 7.5 8.5 6.5 6 6C8.5 5.5 10.5 4.5 12 2Z" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1"/>
        <path d="M12 10V22" stroke={color} strokeWidth="1" strokeLinecap="round"/>
        <path d="M12 14C12 14 9 15 8 17" stroke={color} strokeWidth="1" strokeLinecap="round"/>
        <path d="M12 16C12 16 15 17 16 19" stroke={color} strokeWidth="1" strokeLinecap="round"/>
    </svg>
);

export const FloatingPetal: React.FC<FlowerProps> = ({ className, color = "currentColor", size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
         <path d="M12 2C6 2 2 8 2 12C2 18 12 22 12 22C12 22 22 18 22 12C22 8 18 2 12 2Z" fillOpacity="0.2"/>
    </svg>
);
