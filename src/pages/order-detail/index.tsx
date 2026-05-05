import { useState, useEffect } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import Navbar from '../../components/Navbar'
import GlassCard from '../../components/GlassCard'
import Button from '../../components/Button'
import './index.scss'

export default function OrderDetail() {
  const [timeLeft] = useState('02:45:12'); // Mock countdown

  useEffect(() => {
    const timer = setInterval(() => {
      // Mock countdown logic
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRefund = () => {
    Taro.showModal({
      title: 'REFUND POLICY',
      content: 'Cancellations within 24h will incur a 20% penalty. Confirm refund?',
      confirmColor: '#bf9563',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: 'Refund Initiated', icon: 'success' });
        }
      }
    });
  };

  return (
    <View className='min-h-screen bg-mimo-surface pb-10'>
      <Navbar title='BOOKING CONFIRMED' showBack />
      
      <ScrollView scrollY className='h-screen pt-24 px-6'>
        <View className='flex flex-col items-center mb-10'>
          <View className='w-20 h-20 rounded-full bg-mimo-primary/20 border-2 border-mimo-primary flex items-center justify-center mb-4 shadow-glow-gold'>
            <Text className='font-space text-3xl text-mimo-primary'>✓</Text>
          </View>
          <Text className='font-space text-2xl font-bold mimo-ivory tracking-tighter uppercase'>Reservation Secured</Text>
          <Text className='font-vietnam text-xs text-mimo-on-surface-variant uppercase tracking-widest mt-1'>Order ID: MIMO-7721-X</Text>
        </View>

        <GlassCard className='p-6 mb-6'>
          <View className='flex justify-between items-center mb-6'>
            <View>
              <Text className='font-space text-[10px] text-mimo-on-surface-variant uppercase tracking-widest block mb-1'>Table</Text>
              <Text className='font-space text-2xl font-bold mimo-ivory'>V01 (VVIP)</Text>
            </View>
            <View className='text-right'>
              <Text className='font-space text-[10px] text-mimo-on-surface-variant uppercase tracking-widest block mb-1'>Arrival Deadline</Text>
              <Text className='font-space text-2xl font-bold mimo-primary'>{timeLeft}</Text>
            </View>
          </View>

          <View className='border-t-1 border-white/5 pt-6 flex flex-col gap-4'>
            <View className='flex justify-between'>
              <Text className='font-vietnam text-xs text-mimo-on-surface-variant'>Minimum Spend</Text>
              <Text className='font-space text-xs mimo-ivory'>¥8,888</Text>
            </View>
            <View className='flex justify-between'>
              <Text className='font-vietnam text-xs text-mimo-on-surface-variant'>Pre-authorization</Text>
              <Text className='font-space text-xs mimo-ivory'>¥2,000</Text>
            </View>
            <View className='flex justify-between pt-4 border-t-1 border-white/5'>
              <Text className='font-space text-xs font-bold mimo-ivory uppercase'>Total Amount</Text>
              <Text className='font-space text-lg font-bold mimo-primary'>¥8,888</Text>
            </View>
          </View>
        </GlassCard>

        <View className='flex flex-col gap-4 mb-20'>
          <Button variant='primary' className='w-full'>DOWNLOAD E-TICKET</Button>
          <Button variant='secondary' className='w-full' onClick={handleRefund}>CANCEL & REFUND</Button>
        </View>

        <View className='text-center opacity-30 pb-10'>
          <Text className='font-space text-[10px] text-mimo-on-surface uppercase tracking-[0.5em]'>
            NOCTURNAL ELEGANCE • MIMO
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}
