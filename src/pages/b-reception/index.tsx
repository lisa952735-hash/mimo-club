import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Navbar from '../../components/Navbar'
import CheckInCard from '../../components/CheckInCard'
import './index.scss'

export default function BReception() {
  const [activeTab, setActiveTab] = useState<'pending' | 'verified'>('pending');
  const [verifiedList, setVerifiedList] = useState<any[]>([]);

  const pendingList = [
    { id: 'ORD-7721', name: 'David Zhang', table: 'V01', pr: 'Sophia Chen' },
    { id: 'ORD-7725', name: 'Michael Chen', table: 'A03', pr: 'Sophia Chen' },
  ];

  const handleVerify = (guest: any) => {
    setVerifiedList([guest, ...verifiedList]);
  };

  return (
    <View className='min-h-screen bg-mimo-surface pb-10'>
      <Navbar title='RECEPTION HUB' />
      
      <ScrollView scrollY className='h-screen pt-24 px-6'>
        {/* Hub Header */}
        <View className='mb-8 flex justify-between items-end'>
          <View>
            <Text className='font-space text-xs tracking-[0.3em] uppercase mimo-primary block mb-2 opacity-80'>
              Guest Entrance
            </Text>
            <Text className='font-space text-3xl font-bold mimo-ivory block mb-2 tracking-tighter uppercase leading-none'>
              SCAN &<br/>VERIFY.
            </Text>
          </View>
          <View className='bg-mimo-primary p-4 rounded-xl shadow-glow-gold' onClick={() => {}}>
            <View className='w-8 h-8 border-2 border-mimo-ivory relative'>
               <View className='absolute top-1/2 left-0 right-0 h-0.5 bg-mimo-ivory -translate-y-1/2' />
            </View>
          </View>
        </View>

        {/* Tab Control */}
        <View className='flex gap-4 mb-6'>
          <View 
            className={`px-6 py-2 rounded-full border-1 transition-all ${activeTab === 'pending' ? 'bg-mimo-primary border-mimo-primary' : 'bg-transparent border-white/10'}`}
            onClick={() => setActiveTab('pending')}
          >
            <Text className={`font-space text-[10px] font-bold tracking-widest uppercase ${activeTab === 'pending' ? 'text-black' : 'text-mimo-on-surface-variant'}`}>Waiting</Text>
          </View>
          <View 
            className={`px-6 py-2 rounded-full border-1 transition-all ${activeTab === 'verified' ? 'bg-mimo-primary border-mimo-primary' : 'bg-transparent border-white/10'}`}
            onClick={() => setActiveTab('verified')}
          >
            <Text className={`font-space text-[10px] font-bold tracking-widest uppercase ${activeTab === 'verified' ? 'text-black' : 'text-mimo-on-surface-variant'}`}>Verified</Text>
          </View>
        </View>

        {/* Guest List */}
        <View className='flex flex-col'>
          {activeTab === 'pending' ? (
            pendingList.filter(p => !verifiedList.find(v => v.id === p.id)).map((guest) => (
              <CheckInCard 
                key={guest.id}
                orderId={guest.id}
                customerName={guest.name}
                tableId={guest.table}
                boundPR={guest.pr}
                status='pending'
                onVerify={() => handleVerify(guest)}
              />
            ))
          ) : (
            verifiedList.map((guest) => (
              <CheckInCard 
                key={guest.id}
                orderId={guest.id}
                customerName={guest.name}
                tableId={guest.table}
                boundPR={guest.pr}
                status='verified'
                onVerify={() => {}}
              />
            ))
          )}
        </View>

        <View className='mt-10 mb-20 text-center opacity-30'>
          <Text className='font-space text-[10px] text-mimo-on-surface uppercase tracking-[0.5em]'>
            MIMO RECEPTION OPS
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}
