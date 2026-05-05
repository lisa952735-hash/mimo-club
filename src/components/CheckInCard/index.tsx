import React from 'react';
import { View, Text } from '@tarojs/components';
import GlassCard from '../GlassCard';
import Button from '../Button';

interface CheckInCardProps {
  orderId: string;
  customerName: string;
  tableId: string;
  boundPR: string;
  status: 'pending' | 'verified';
  onVerify: () => void;
}

const CheckInCard: React.FC<CheckInCardProps> = ({ 
  orderId, 
  customerName, 
  tableId, 
  boundPR, 
  status,
  onVerify 
}) => {
  return (
    <GlassCard className='mb-4 p-6' glow={status === 'verified'}>
      <View className='flex justify-between items-start mb-6'>
        <View>
          <Text className='font-space text-[10px] text-mimo-on-surface-variant uppercase tracking-widest block mb-1'>Customer</Text>
          <Text className='font-space text-2xl font-bold mimo-ivory uppercase tracking-tighter'>{customerName}</Text>
        </View>
        <View className='text-right'>
          <Text className='font-space text-[10px] text-mimo-on-surface-variant uppercase tracking-widest block mb-1'>Order ID</Text>
          <Text className='font-space text-sm font-bold mimo-primary uppercase'>{orderId}</Text>
        </View>
      </View>

      <View className='grid grid-cols-2 gap-4 mb-6 border-y-1 border-white/5 py-4'>
        <View>
          <Text className='font-space text-[10px] text-mimo-on-surface-variant uppercase tracking-widest block mb-1'>Table</Text>
          <Text className='font-space text-lg font-bold mimo-ivory'>{tableId}</Text>
        </View>
        <View>
          <Text className='font-space text-[10px] text-mimo-on-surface-variant uppercase tracking-widest block mb-1'>Bound PR</Text>
          <Text className='font-space text-lg font-bold mimo-ivory'>{boundPR}</Text>
        </View>
      </View>

      {status === 'pending' ? (
        <Button variant='primary' className='w-full' onClick={onVerify}>
          VERIFY & CHECK-IN
        </Button>
      ) : (
        <View className='w-full py-3 bg-mimo-forest/20 rounded-lg flex items-center justify-center border-1 border-mimo-forest/30'>
          <Text className='font-space text-xs text-mimo-forest font-bold tracking-[0.3em] uppercase'>ENTRY GRANTED</Text>
        </View>
      )}
    </GlassCard>
  );
};

export default CheckInCard;
