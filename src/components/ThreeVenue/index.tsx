import React, { useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import './index.scss';

const WALL_IMG = 'https://images.unsplash.com/photo-1566417713940-db791f46b99c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
const FLOOR_IMG = 'https://images.unsplash.com/photo-1541339907198-e08759df9a73?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';

const ThreeVenue: React.FC = () => {
  const [rotateY, setRotateY] = useState(0);

  const handleTouchMove = (e: any) => {
    const x = e.touches[0].clientX;
    const windowWidth = 375; // Approx for mobile
    const rotation = ((x / windowWidth) - 0.5) * 60; // Max 30 deg each way
    setRotateY(rotation);
  };

  return (
    <View 
      className='three-container'
      onTouchMove={handleTouchMove}
    >
      <View className='scene' style={{ transform: `rotateY(${rotateY}deg)` }}>
        {/* Floor */}
        <View className='face floor'>
          <Image src={FLOOR_IMG} mode='aspectFill' className='w-full h-full opacity-40' />
        </View>
        
        {/* Back Wall */}
        <View className='face back'>
          <Image src={WALL_IMG} mode='aspectFill' className='w-full h-full opacity-60' />
          <View className='absolute inset-0 bg-mimo-primary/10' />
          <View className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center'>
            <Text className='font-space text-4xl font-bold mimo-ivory tracking-tighter uppercase opacity-80'>MIMO VVIP</Text>
            <View className='w-20 h-0.5 bg-mimo-primary mx-auto mt-2 shadow-glow-gold' />
          </View>
        </View>

        {/* Left Wall */}
        <View className='face left'>
          <View className='w-full h-full bg-gradient-to-r from-black via-mimo-surface to-transparent opacity-80' />
        </View>

        {/* Right Wall */}
        <View className='face right'>
          <View className='w-full h-full bg-gradient-to-l from-black via-mimo-surface to-transparent opacity-80' />
        </View>

        {/* Floating Table (Mock) */}
        <View className='table-container'>
           <View className='table-top' />
           <View className='table-glow' />
        </View>
      </View>

      <View className='absolute bottom-10 left-0 right-0 text-center pointer-events-none'>
        <Text className='font-space text-[10px] text-mimo-primary uppercase tracking-[0.4em] animate-pulse'>
          Swipe to Explore 360°
        </Text>
      </View>
    </View>
  );
};

export default ThreeVenue;
