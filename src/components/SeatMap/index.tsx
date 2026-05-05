import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import classNames from 'classnames';

export type SeatStatus = 'available' | 'locked' | 'sold' | 'selected';

export interface Seat {
  id: string;
  name: string;
  status: SeatStatus;
  type: 'VVIP' | 'VIP' | 'TABLE' | 'BOOTH';
  minSpend: string;
  x: number; // Percentage from left
  y: number; // Percentage from top
}

interface SeatMapProps {
  seats: Seat[];
  selectedSeatId: string | null;
  onSelect: (seat: Seat) => void;
  backgroundImage: string;
}

const SeatMap: React.FC<SeatMapProps> = ({ seats, selectedSeatId, onSelect, backgroundImage }) => {
  return (
    <View className='relative w-full rounded-2xl overflow-hidden border border-primary-20 bg-background-60 shadow-2xl' style={{ height: '1100rpx', backgroundColor: '#0e0f03' }}>
      {/* The Map Background */}
      <View className='absolute inset-0' style={{ zIndex: 1 }}>
        <Image 
          src={backgroundImage} 
          mode='aspectFill' 
          className='w-full h-full' 
          style={{ opacity: 0.8 }}
        />
        {/* Top Gradient to blend with header */}
        <View className='absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background-80 to-transparent' />
        {/* Bottom Gradient for legend area */}
        <View className='absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background-90 via-background-40 to-transparent' />
      </View>

      {/* Stage Indicator Overlay */}
      <View className='absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none' style={{ zIndex: 2 }}>
        <View className='w-40 h-40 rounded-full border border-primary-20 flex-center'>
          <View className='w-32 h-32 rounded-full border border-primary-10 animate-pulse flex-center'>
            <Text className='mimo-primary text-[20rpx] font-space font-bold tracking-[0.5em] opacity-40'>STAGE</Text>
          </View>
        </View>
      </View>

      {/* Interactive Seat Nodes */}
      <View className='absolute inset-0' style={{ zIndex: 10 }}>
        {seats.map((seat) => (
          <View
            key={seat.id}
            className='absolute flex-center'
            style={{ 
              left: `${seat.x}%`, 
              top: `${seat.y}%`,
              width: '80rpx',
              height: '80rpx',
              transform: 'translate(-50%, -50%)',
              zIndex: selectedSeatId === seat.id ? 100 : 10
            }}
            onClick={() => seat.status === 'available' && onSelect(seat)}
          >
            {/* The Outer Ring / Glow */}
            <View 
              className={classNames(
                'absolute w-12 h-12 rounded-full border-2 transition-all duration-300',
                {
                  'border-primary scale-125 glow-gold bg-primary-20': selectedSeatId === seat.id,
                  'border-primary-40 bg-background-60': seat.status === 'available' && selectedSeatId !== seat.id,
                  'border-red-500-20 bg-red-900-10 opacity-30': seat.status === 'sold',
                  'border-yellow-500-20 bg-yellow-900-10': seat.status === 'locked'
                }
              )}
            />

            {/* The Inner Label */}
            <Text 
              className={classNames(
                'text-[18rpx] font-bold font-space relative z-10',
                {
                  'text-on-primary': selectedSeatId === seat.id,
                  'mimo-primary': seat.status === 'available' && selectedSeatId !== seat.id,
                  'text-red-500 opacity-40': seat.status === 'sold',
                  'text-yellow-500': seat.status === 'locked'
                }
              )}
            >
              {seat.name}
            </Text>

            {/* VVIP Sparkle/Indicator */}
            {seat.type === 'VVIP' && seat.status === 'available' && (
              <View className='absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full glow-gold animate-pulse' />
            )}
          </View>
        ))}
      </View>

      {/* Legend - Moved to bottom and more distinct */}
      <View className='absolute bottom-8 left-6 right-6 flex-around p-4 glass-surface rounded-2xl border border-primary-20' style={{ zIndex: 20 }}>
        <View className='flex items-center gap-2'>
          <View className='w-4 h-4 rounded-full border border-primary-40 bg-background-40' />
          <Text className='text-[20rpx] mimo-ivory opacity-80'>可选席位</Text>
        </View>
        <View className='flex items-center gap-2'>
          <View className='w-4 h-4 rounded-full border border-primary glow-gold bg-primary' />
          <Text className='text-[20rpx] mimo-primary font-bold'>当前选中</Text>
        </View>
        <View className='flex items-center gap-2'>
          <View className='w-4 h-4 rounded-full border border-red-500 bg-red-900-20 opacity-30' />
          <Text className='text-[20rpx] mimo-ivory opacity-40'>席位已售</Text>
        </View>
      </View>
    </View>
  );
};

export default SeatMap;
