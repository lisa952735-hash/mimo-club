import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Navbar from '../../components/Navbar'
import GlassCard from '../../components/GlassCard'
import Button from '../../components/Button'
import CustomerCard, { CustomerTier } from '../../components/CustomerCard'
import './index.scss'

export default function CRM() {
  const [activeTab, setActiveTab] = useState<'registry' | 'schedule'>('registry');

  const customers = [
    { name: 'David Zhang', phone: '138****0012', tier: 'VVIP' as CustomerTier, totalSpent: '¥124,000', lastVisit: '2 Days Ago', tags: ['WHALE', 'DOM PERIGNON', 'STAGE VIEW'] },
    { name: 'Jessica Lee', phone: '139****8844', tier: 'PLATINUM' as CustomerTier, totalSpent: '¥45,500', lastVisit: '1 Week Ago', tags: ['REGULAR', 'FRIENDLY', 'HENNESSY'] },
    { name: 'Michael Chen', phone: '137****3321', tier: 'GOLD' as CustomerTier, totalSpent: '¥12,000', lastVisit: 'Tonight', tags: ['NEW', 'POTENTIAL'] },
  ];

  const schedule = [
    { time: '22:00', customer: 'David Zhang', table: 'V01', status: 'confirmed' },
    { time: '22:30', customer: 'Michael Chen', table: 'A03', status: 'pending' },
    { time: '23:00', customer: 'Unknown Guest', table: 'B02', status: 'locked' },
  ];

  return (
    <View className='min-h-screen bg-mimo-surface pb-10'>
      <Navbar title='CRM & SCHEDULE' showBack />
      
      <View className='pt-24 px-6 mb-6 flex gap-4'>
        <View 
          className={`flex-1 text-center pb-2 border-b-2 transition-all ${activeTab === 'registry' ? 'border-mimo-primary' : 'border-transparent'}`}
          onClick={() => setActiveTab('registry')}
        >
          <Text className={`font-space text-xs tracking-widest uppercase ${activeTab === 'registry' ? 'mimo-primary font-bold' : 'text-mimo-on-surface-variant'}`}>Registry</Text>
        </View>
        <View 
          className={`flex-1 text-center pb-2 border-b-2 transition-all ${activeTab === 'schedule' ? 'border-mimo-primary' : 'border-transparent'}`}
          onClick={() => setActiveTab('schedule')}
        >
          <Text className={`font-space text-xs tracking-widest uppercase ${activeTab === 'schedule' ? 'mimo-primary font-bold' : 'text-mimo-on-surface-variant'}`}>Schedule</Text>
        </View>
      </View>

      <ScrollView scrollY className='px-6 h-[calc(100vh-160px)]'>
        {activeTab === 'registry' ? (
          <View className='flex flex-col'>
            {customers.map((c, idx) => (
              <CustomerCard key={idx} {...c} />
            ))}
          </View>
        ) : (
          <View className='flex flex-col gap-4'>
            {schedule.map((item, idx) => (
              <GlassCard key={idx} className='p-5 flex items-center justify-between'>
                <View className='flex items-center gap-4'>
                  <Text className='font-space text-lg font-bold mimo-primary'>{item.time}</Text>
                  <View>
                    <Text className='font-space text-sm font-bold mimo-ivory block uppercase'>{item.customer}</Text>
                    <Text className='font-space text-[10px] text-mimo-on-surface-variant uppercase tracking-widest'>Table {item.table}</Text>
                  </View>
                </View>
                <Button variant='secondary' className='px-3 py-1 text-[10px]'>DELAY LOCK</Button>
              </GlassCard>
            ))}
          </View>
        )}

        <View className='mt-10 mb-20 text-center opacity-30'>
          <Text className='font-space text-[10px] text-mimo-on-surface uppercase tracking-[0.5em]'>
            MIMO CRM CORE
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}
