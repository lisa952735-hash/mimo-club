import React from 'react';
import { View, Text } from '@tarojs/components';
import GlassCard from '../GlassCard';
import classNames from 'classnames';

export type CustomerTier = 'VVIP' | 'PLATINUM' | 'GOLD' | 'REGULAR';

interface CustomerCardProps {
  name: string;
  phone: string;
  tier: CustomerTier;
  totalSpent: string;
  lastVisit: string;
  tags: string[];
}

const CustomerCard: React.FC<CustomerCardProps> = ({ 
  name, 
  phone, 
  tier, 
  totalSpent, 
  lastVisit,
  tags 
}) => {
  const tierConfig = {
    VVIP: { color: 'mimo-primary', bg: 'bg-mimo-primary/10' },
    PLATINUM: { color: 'text-mimo-ivory', bg: 'bg-white/10' },
    GOLD: { color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    REGULAR: { color: 'text-mimo-on-surface-variant', bg: 'bg-white/5' },
  };

  const config = tierConfig[tier];

  return (
    <GlassCard className='mb-4 p-5'>
      <View className='flex justify-between items-start mb-4'>
        <View>
          <Text className='font-space text-lg font-bold mimo-ivory block uppercase tracking-tight'>{name}</Text>
          <Text className='font-vietnam text-xs text-mimo-on-surface-variant'>{phone}</Text>
        </View>
        <View className={classNames('px-2 py-0.5 rounded-sm', config.bg)}>
          <Text className={classNames('font-space text-[9px] font-bold tracking-widest', config.color)}>
            {tier}
          </Text>
        </View>
      </View>

      <View className='flex gap-2 mb-4'>
        {tags.map((tag, idx) => (
          <View key={idx} className='bg-white/5 border-1 border-white/5 px-2 py-0.5 rounded-sm'>
            <Text className='font-space text-[8px] text-mimo-on-surface-variant uppercase tracking-tighter'>{tag}</Text>
          </View>
        ))}
      </View>

      <View className='flex justify-between items-end pt-4 border-t-1 border-white/5'>
        <View>
          <Text className='font-space text-[9px] text-mimo-on-surface-variant uppercase block'>Last Visit</Text>
          <Text className='font-space text-xs text-mimo-ivory uppercase'>{lastVisit}</Text>
        </View>
        <View className='text-right'>
          <Text className='font-space text-[9px] text-mimo-on-surface-variant uppercase block'>Total Spent</Text>
          <Text className='font-space text-sm font-bold mimo-primary'>{totalSpent}</Text>
        </View>
      </View>
    </GlassCard>
  );
};

export default CustomerCard;
