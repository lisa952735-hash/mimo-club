import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import Navbar from '../../components/Navbar'
import GlassCard from '../../components/GlassCard'
import StatCard from '../../components/StatCard'
import Icon from '../../components/Icon'

// Importing real assets for PR profile
import prAvatar from '../../assets/hero_real.png';

export default function MDashboard() {
  const activeBookings = [
    { id: 'VVIP-7721', table: 'V01', status: '已付订金', amount: '¥8,888', time: '今晚 22:00', client: '陈先生' },
    { id: 'VIP-7725', table: 'A03', status: '待到店', amount: '¥5,200', time: '今晚 22:15', countdown: '12分钟' },
  ];

  return (
    <View className='min-h-screen bg-surface pb-10'>
      {/* Custom Header with Back Button */}
      <View className='nav-glass h-24 flex items-center px-6 pt-10 fixed top-0 w-full z-50'>
        <View onClick={() => Taro.navigateBack()}>
          <Icon name='arrow_forward' size={24} color='#ecbf88' className='rotate-180' />
        </View>
        <Text className='flex-1 text-center font-space text-sm tracking-[0.3em] mimo-primary font-bold'>PR 数字化指挥中心</Text>
        <View className='w-6' />
      </View>
      
      <ScrollView scrollY className='h-screen pt-28 px-6'>
        {/* PR Profile Header */}
        <View className='flex items-center gap-6 mb-10'>
          <View className='w-20 h-20 rounded-full border-2 border-primary p-1 overflow-hidden'>
            <Image src={prAvatar} mode='aspectFill' className='w-full h-full' />
          </View>
          <View>
            <Text className='font-space text-2xl font-bold mimo-ivory block'>SOPHIA CHEN</Text>
            <Text className='text-xs mimo-primary opacity-70 tracking-widest uppercase'>高级 VIP 客户经理 • 工号: 007</Text>
          </View>
        </View>

        {/* Real-time Stats */}
        <View className='grid grid-cols-2 gap-4 mb-10'>
          <StatCard label='今日预约' value='12' trend='15%' trendType='up' />
          <StatCard label='锁定客户' value='142' trend='8' trendType='up' />
          <StatCard label='预估营收' value='¥64K' trend='22%' trendType='up' />
          <StatCard label='到店率' value='92%' trend='3%' trendType='down' />
        </View>

        {/* Active Bookings List */}
        <View className='mb-8'>
          <View className='flex-between mb-6'>
            <View>
              <Text className='text-headline-md mimo-primary block font-space text-lg'>活跃预订</Text>
              <Text className='text-micro mimo-on-surface-variant opacity-50'>实时监控您的客户到店状态</Text>
            </View>
            <Text className='text-micro mimo-primary border-b border-primary' onClick={() => Taro.navigateTo({ url: '/pages/crm/index' })}>查看全部客户</Text>
          </View>
          
          <View className='space-y-4'>
            {activeBookings.map((booking) => (
              <GlassCard key={booking.id} className='p-5 border-primary-10'>
                <View className='flex-between mb-4'>
                  <View className='flex items-center gap-2'>
                    <View className='py-1 px-3 bg-primary rounded-md'>
                      <Text className='text-on-primary text-micro font-bold'>{booking.table}</Text>
                    </View>
                    <Text className='mimo-ivory text-sm font-bold'>{booking.client}</Text>
                  </View>
                  <Text className='mimo-primary text-micro font-bold uppercase'>{booking.status}</Text>
                </View>
                <View className='flex-between items-end'>
                  <View>
                    <Text className='text-micro mimo-on-surface-variant block mb-1'>预订时间: {booking.time}</Text>
                    <Text className='text-sm mimo-ivory font-space'>{booking.amount}</Text>
                  </View>
                  {booking.countdown && (
                    <View className='flex items-center gap-1 bg-red-500/10 py-1 px-3 rounded-full'>
                      <Text className='text-red-500 text-micro font-bold'>距到店: {booking.countdown}</Text>
                    </View>
                  )}
                </View>
              </GlassCard>
            ))}
          </View>
        </View>

        {/* Efficiency Tools */}
        <View className='mb-24'>
          <Text className='text-label-sm mimo-primary mb-6 block opacity-60'>营销提效工具</Text>
          <View className='grid grid-cols-2 gap-4'>
            <GlassCard className='p-6 flex-center flex-col gap-3' onClick={() => Taro.navigateTo({ url: '/pages/crm/index' })}>
              <Icon name='person' size={24} />
              <Text className='text-micro mimo-ivory font-bold tracking-widest'>客户公海</Text>
            </GlassCard>
            <GlassCard className='p-6 flex-center flex-col gap-3' onClick={() => Taro.navigateTo({ url: '/pages/poster/index' })}>
              <Icon name='campaign' size={24} />
              <Text className='text-micro mimo-ivory font-bold tracking-widest'>生成营销海报</Text>
            </GlassCard>
          </View>
        </View>

        <View className='py-10 text-center opacity-20'>
          <Text className='font-space text-micro tracking-[0.5em] mimo-ivory'>MIMO INTERNAL OPERATIONS</Text>
        </View>
      </ScrollView>
    </View>
  )
}
