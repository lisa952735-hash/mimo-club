import React from 'react';
import { View, Text } from '@tarojs/components';

interface AnalyticsChartProps {
  data: { label: string; value: number }[];
  title: string;
}

const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <View className='bg-white/5 border-1 border-white/5 rounded-xl p-6 mb-6'>
      <Text className='font-space text-xs text-mimo-on-surface-variant uppercase tracking-widest block mb-6'>{title}</Text>
      <View className='flex items-end justify-between h-32 gap-2'>
        {data.map((item, idx) => (
          <View key={idx} className='flex-1 flex flex-col items-center gap-2'>
            <View 
              className='w-full bg-mimo-primary/40 rounded-t-sm relative group transition-all hover:bg-mimo-primary' 
              style={{ height: `${(item.value / maxValue) * 100}%` }}
            >
               <View className='absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-mimo-primary px-2 py-0.5 rounded'>
                 <Text className='text-black text-[8px] font-bold'>{item.value}</Text>
               </View>
            </View>
            <Text className='font-space text-[8px] text-mimo-on-surface-variant uppercase'>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default AnalyticsChart;
