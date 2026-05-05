import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import GlassCard from '../../components/GlassCard'
import StatCard from '../../components/StatCard'
import Icon from '../../components/Icon'

const REVENUE_DATA = [
  { label: '周一', value: 45000 },
  { label: '周二', value: 38000 },
  { label: '周三', value: 52000 },
  { label: '周四', value: 68000 },
  { label: '周五', value: 125000 },
  { label: '周六', value: 148000 },
  { label: '周日', value: 92000 },
];

export default function BAdmin() {
  const [activeTab, setActiveTab] = useState<'analytics' | 'posture' | 'config'>('analytics');

  return (
    <View className='min-h-screen bg-surface pb-10'>
      {/* Admin Header */}
      <View className='nav-glass h-24 flex items-center px-6 pt-10 fixed top-0 w-full z-50'>
        <View onClick={() => Taro.navigateBack()}>
          <Icon name='arrow_forward' size={24} color='#ecbf88' className='rotate-180' />
        </View>
        <Text className='flex-1 text-center font-space text-sm tracking-[0.3em] mimo-primary font-bold'>MIMO 门店数字化中控</Text>
        <View className='w-6' />
      </View>

      {/* Segment Control */}
      <View className='pt-28 px-6 mb-8 flex gap-3 overflow-x-auto no-scrollbar'>
        {[
          { key: 'analytics', label: '营收概览' },
          { key: 'posture', label: '实时台位' },
          { key: 'config', label: '运营配置' }
        ].map((tab) => (
          <View 
            key={tab.key}
            className={`px-8 py-3 rounded-xl border transition-all whitespace-nowrap flex-center ${activeTab === tab.key ? 'bg-primary border-primary' : 'bg-primary-5 border-primary-20'}`}
            onClick={() => setActiveTab(tab.key as any)}
          >
            <Text className={`text-xs font-bold tracking-widest ${activeTab === tab.key ? 'text-on-primary' : 'mimo-primary'}`}>{tab.label}</Text>
          </View>
        ))}
      </View>

      <ScrollView scrollY className='px-6 h-[calc(100vh-200px)]'>
        {activeTab === 'analytics' && (
          <View className='space-y-6'>
            <View className='grid grid-cols-2 gap-4'>
              <StatCard label='本周总营收' value='¥568K' trend='12%' trendType='up' />
              <StatCard label='单台平均收益' value='¥7.2K' trend='5%' trendType='up' />
            </View>
            
            <GlassCard className='p-6 border-primary-10'>
              <Text className='text-label-sm mimo-primary mb-6 block'>本周趋势概览</Text>
              <View className='flex items-end justify-between h-40 pt-4'>
                {REVENUE_DATA.map((d, i) => (
                  <View key={i} className='flex flex-col items-center gap-2'>
                    <View 
                      className='w-4 bg-primary rounded-t-sm opacity-60' 
                      style={{ height: `${(d.value / 150000) * 100}%` }}
                    />
                    <Text className='text-[16rpx] mimo-on-surface-variant'>{d.label}</Text>
                  </View>
                ))}
              </View>
            </GlassCard>

            <GlassCard className='p-6 border-primary-10'>
              <Text className='text-label-sm mimo-primary mb-4 block'>运营决策参考</Text>
              <Text className='text-xs mimo-on-surface-variant leading-relaxed opacity-80'>
                周五与周六的营收总额达到 ¥273K。建议下周针对 VVIP 卡座的上座率，上调 15% 的低消限额以优化单位收益。
              </Text>
            </GlassCard>
          </View>
        )}

        {activeTab === 'posture' && (
          <View className='space-y-6'>
            <View className='mb-6'>
              <Text className='text-headline-md mimo-primary block font-space text-lg'>实时台位看板</Text>
              <Text className='text-micro mimo-on-surface-variant opacity-60'>上座率: 74% • 剩余 5 台位可用</Text>
            </View>

            {/* Placeholder for Seat Map - Since SeatMap component is missing real icons/styles */}
            <GlassCard className='h-80 flex-center flex-col gap-4 border-primary-20 bg-primary-5'>
              <Icon name='event_seat' size={48} opacity={0.3} />
              <Text className='mimo-primary text-xs opacity-50 tracking-widest'>实时动态台型图已就绪</Text>
              <View className='py-2 px-6 border border-primary rounded-full'>
                <Text className='mimo-primary text-micro'>进入 3D 渲染视图</Text>
              </View>
            </GlassCard>

            <View className='grid grid-cols-2 gap-4'>
              <View className='p-5 glass-surface rounded-xl border border-primary-10 flex-center flex-col gap-2'>
                <Text className='mimo-primary text-sm font-bold'>一键释放锁定</Text>
                <Text className='text-micro mimo-on-surface-variant opacity-50'>针对超时未到店台位</Text>
              </View>
              <View className='p-5 glass-surface rounded-xl border border-red-500/20 flex-center flex-col gap-2'>
                <Text className='text-red-500 text-sm font-bold'>紧急锁定全场</Text>
                <Text className='text-micro text-red-500/50 opacity-50'>仅用于大型包场活动</Text>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'config' && (
          <View className='space-y-6'>
            <GlassCard className='p-6 border-primary-10'>
              <Text className='text-label-sm mimo-primary mb-8 block'>套餐价格配置</Text>
              <View className='space-y-6'>
                {[
                  { name: 'VVIP 区 (周末)', price: '¥8,888' },
                  { name: 'VIP 区 (周末)', price: '¥5,200' },
                  { name: '普通卡座 (平时)', price: '¥1,200' }
                ].map((item, i) => (
                  <View key={i} className='flex-between border-b border-primary-5 pb-4'>
                    <Text className='text-sm mimo-ivory'>{item.name}</Text>
                    <Text className='text-sm mimo-primary font-space font-bold'>{item.price}</Text>
                  </View>
                ))}
              </View>
            </GlassCard>

            <GlassCard className='p-6 border-primary-10'>
              <Text className='text-label-sm mimo-primary mb-8 block'>自动释放策略</Text>
              <View className='space-y-6'>
                <View className='flex-between'>
                  <Text className='text-sm mimo-ivory'>自动释放计时器</Text>
                  <Text className='text-sm mimo-primary font-bold'>30 分钟</Text>
                </View>
                <View className='flex-between'>
                  <Text className='text-sm mimo-ivory'>违约订金扣除比</Text>
                  <Text className='text-sm mimo-primary font-bold'>100%</Text>
                </View>
              </View>
            </GlassCard>
          </View>
        )}

        <View className='py-12 text-center opacity-20'>
          <Text className='font-space text-micro tracking-[0.5em] mimo-ivory uppercase'>MIMO CENTRAL CONTROL</Text>
        </View>
      </ScrollView>
    </View>
  )
}
