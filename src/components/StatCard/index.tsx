import React from 'react';
import { View, Text } from '@tarojs/components';
import GlassCard from '../GlassCard';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: string;
  trendType?: 'up' | 'down';
}

const StatCard: React.FC<StatCardProps> = ({ label, value, trend, trendType = 'up' }) => {
  return (
    <GlassCard className='p-6 flex flex-col justify-between h-32'>
      <Text className='font-space text-[10px] text-mimo-on-surface-variant uppercase tracking-[0.2em] font-bold'>
        {label}
      </Text>
      <View className='flex items-baseline justify-between'>
        <Text className='font-space text-3xl font-bold mimo-ivory'>{value}</Text>
        {trend && (
          <Text className={`font-space text-[10px] font-bold ${trendType === 'up' ? 'text-mimo-forest' : 'text-red-500'}`}>
            {trendType === 'up' ? '↑' : '↓'} {trend}
          </Text>
        )}
      </View>
    </GlassCard>
  );
};

export default StatCard;
