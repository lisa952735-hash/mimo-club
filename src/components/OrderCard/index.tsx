import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Icon from '../Icon';

interface OrderCardProps {
  id: string;
  date: string;
  title: string;
  amount: string;
  status: '待支付' | '已完成' | '已取消' | '待使用';
}

const OrderCard: React.FC<OrderCardProps> = ({ id, date, title, amount, status }) => {
  const statusColors = {
    '待支付': 'rgba(236, 191, 136, 1)',
    '待使用': 'rgba(236, 191, 136, 1)',
    '已完成': '#e4e4cc',
    '已取消': 'rgba(211, 196, 182, 0.4)'
  };

  const isPending = status === '待支付' || status === '待使用';

  return (
    <View className={`glass-card rounded-xl overflow-hidden relative group mb-6 ${isPending ? 'border-primary-30' : 'opacity-90 hover:opacity-100 transition-all duration-300'}`}>
      {/* Status Badge */}
      <View className='absolute bg-primary-10 border border-primary-30 px-3 py-1 rounded-full z-10' style={{ top: '32rpx', right: '32rpx' }}>
        <Text className='font-bold text-label-sm tracking-widest' style={{ color: statusColors[status] }}>{status}</Text>
      </View>

      <View className='p-6'>
        <View className='flex items-center gap-4 mb-6'>
          <View className='w-16 h-16 shrink-0 rounded-lg overflow-hidden border border-primary-10 bg-surface-container'>
            {/* Placeholder image for order icon */}
            <View className='w-full h-full flex-center' style={{ backgroundColor: 'rgba(236, 191, 136, 0.05)' }}>
              <Icon name='event_seat' size={24} color='#ecbf88' />
            </View>
          </View>
          <View>
            <Text className='text-label-sm mimo-on-surface-variant uppercase tracking-widest block mb-1'>预订详情</Text>
            <Text className={`text-headline-md block ${isPending ? 'text-gradient-bronze' : 'mimo-ivory'}`}>{title}</Text>
          </View>
        </View>

        <View className='grid grid-cols-2 gap-y-4 border-t border-primary-10 pt-6'>
          <View>
            <Text className='text-label-sm mimo-on-surface-variant mb-1 block uppercase'>订单号</Text>
            <Text className='text-sm mimo-primary font-space'>{id}</Text>
          </View>
          <View className='text-right'>
            <Text className='text-label-sm mimo-on-surface-variant mb-1 block uppercase'>消费金额</Text>
            <Text className='text-sm mimo-primary font-space'>¥ {amount}</Text>
          </View>
          <View style={{ gridColumn: 'span 2 / span 2' }}>
            <Text className='text-label-sm mimo-on-surface-variant mb-1 block uppercase'>预订日期</Text>
            <Text className='text-sm mimo-ivory'>{date}</Text>
          </View>
        </View>

        <View className='mt-8 flex gap-3'>
          <View className='flex-1 py-4 bg-primary rounded flex-center shadow-[0_0_15px_rgba(236,191,136,0.3)] active:scale-[0.98] transition-transform' onClick={() => {}}>
            <Text className='mimo-on-primary text-sm font-bold'>查看详情</Text>
          </View>
          {isPending && (
            <View className='px-6 py-4 glass-card border-primary-40 flex-center rounded active:scale-[0.98] transition-transform' onClick={() => {}}>
              <Text className='mimo-primary text-sm font-bold'>联系管家</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default OrderCard;
