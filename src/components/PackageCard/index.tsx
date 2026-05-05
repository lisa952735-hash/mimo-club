import React from 'react';
import { View, Text, Image } from '@tarojs/components';

interface PackageCardProps {
  title: string;
  price: string;
  image: string;
  description: string;
  badge?: string;
}

const PackageCard: React.FC<PackageCardProps> = ({ title, price, image, description, badge }) => {
  return (
    <View className='glass-card overflow-hidden relative group'>
      {badge && (
        <View className='absolute bg-primary-10 border border-primary-30 px-3 py-1 rounded-full z-10' style={{ top: '32rpx', right: '32rpx' }}>
          <Text className='mimo-primary text-label-sm font-bold uppercase tracking-widest'>{badge}</Text>
        </View>
      )}
      
      <View className='p-6'>
        <View className='flex items-center gap-4 mb-6'>
          <View className='w-32 h-32 shrink-0 rounded-lg overflow-hidden border border-primary-20'>
            <Image 
              src={image} 
              mode='aspectFill' 
              className='w-full h-full' 
              lazyLoad 
            />
          </View>
          <View className='flex-1'>
            <Text className='text-label-sm mimo-on-surface-variant uppercase tracking-widest block mb-1'>精选套餐</Text>
            <Text className='text-headline-md text-gradient-bronze block'>{title}</Text>
          </View>
        </View>

        <View className='border-t border-primary-10 pt-6'>
          <View className='flex justify-between items-end mb-6'>
            <View>
              <Text className='text-label-sm mimo-on-surface-variant mb-1 block'>套餐包含</Text>
              <Text className='text-sm mimo-ivory font-vietnam line-clamp-2 pr-4'>{description}</Text>
            </View>
            <View className='text-right'>
              <Text className='text-label-sm mimo-on-surface-variant mb-1 block'>预订价</Text>
              <Text className='text-headline-md mimo-primary font-space'>¥{price}</Text>
            </View>
          </View>

          <View className='flex gap-3'>
            <View className='flex-1 py-4 bg-primary rounded flex-center atmospheric-glow active:scale-[0.98] transition-transform' onClick={() => {}}>
              <Text className='mimo-on-primary text-sm font-bold'>立即预订</Text>
            </View>
            <View className='px-6 py-4 glass-card border-primary-40 flex-center rounded active:scale-[0.98] transition-transform' onClick={() => {}}>
              <Text className='mimo-primary text-sm font-bold'>详情</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default PackageCard;
