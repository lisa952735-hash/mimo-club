import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import GlassCard from '../GlassCard';
import Button from '../Button';

interface PRCardProps {
  name: string;
  role: string;
  imageUrl: string;
  tags: string[];
  isBound?: boolean;
  onSelect: () => void;
}

const PRCard: React.FC<PRCardProps> = ({ 
  name, 
  role, 
  imageUrl, 
  tags, 
  isBound = false,
  onSelect 
}) => {
  return (
    <GlassCard className='mb-6 overflow-hidden flex flex-col' glow={isBound}>
      <View className='relative h-[400px] w-full overflow-hidden'>
        <Image 
          src={imageUrl} 
          mode='aspectFill' 
          className='w-full h-full grayscale-[0.3] hover:grayscale-0 transition-all duration-500'
          lazyLoad
        />
        <View className='absolute inset-0 bg-gradient-to-t from-mimo-surface via-transparent to-transparent' />
        
        {isBound && (
          <View className='absolute top-4 left-4 bg-mimo-forest/80 backdrop-blur-md px-3 py-1 rounded-sm'>
            <Text className='font-space text-[10px] text-mimo-ivory font-bold tracking-widest'>
              CURRENT MANAGER
            </Text>
          </View>
        )}

        <View className='absolute bottom-6 left-6 right-6'>
          <Text className='font-space text-xs tracking-[0.3em] uppercase mimo-primary block mb-1'>
            {role}
          </Text>
          <Text className='font-space text-3xl font-bold mimo-ivory block mb-3 uppercase tracking-tighter'>
            {name}
          </Text>
          <View className='flex flex-wrap gap-2 mb-6'>
            {tags.map((tag, idx) => (
              <View key={idx} className='bg-white/10 backdrop-blur-sm px-2 py-1 rounded-sm border-1 border-white/5'>
                <Text className='font-space text-[9px] text-mimo-on-surface-variant uppercase tracking-widest'>{tag}</Text>
              </View>
            ))}
          </View>
          <Button 
            variant={isBound ? 'secondary' : 'primary'} 
            className='w-full' 
            onClick={onSelect}
          >
            {isBound ? 'MESSAGE NOW' : 'SELECT THIS TA'}
          </Button>
        </View>
      </View>
    </GlassCard>
  );
};

export default PRCard;
