import React, { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import Navbar from '../../components/Navbar'
import PRCard from '../../components/PRCard'
import LoginModal from '../../components/LoginModal'
import { useAuth } from '../../hooks/useAuth'
import './index.scss'

// Assets (Using the generated high-end images)
const PR_1 = 'https://img.freepik.com/free-photo/beautiful-elegant-woman-nightclub_23-2150549460.jpg';
const PR_2 = 'https://img.freepik.com/free-photo/stylish-man-luxury-bar-interior_23-2150549480.jpg';

export default function PRSelection() {
  const { 
    isLoggedIn, 
    showLoginModal, 
    checkAuth, 
    handleLoginSuccess, 
    handleCloseModal 
  } = useAuth();

  const [boundPRId, setBoundPRId] = useState<number | null>(null);

  const prManagers = [
    {
      id: 1,
      name: 'SOPHIA CHEN',
      role: 'SENIOR VIP HOST',
      imageUrl: PR_1,
      tags: ['EXPERT', 'MULTILINGUAL', 'VVIP SERVICE']
    },
    {
      id: 2,
      name: 'MARCUS WONG',
      role: 'MARKETING DIRECTOR',
      imageUrl: PR_2,
      tags: ['EXCLUSIVE', 'FAST BOOKING', 'PRIVATE EVENTS']
    }
  ];

  const handleSelectPR = (prId: number, prName: string) => {
    checkAuth(() => {
      setBoundPRId(prId);
      Taro.showToast({
        title: `Bound with ${prName}`,
        icon: 'success'
      });
    });
  };

  return (
    <View className='min-h-screen bg-mimo-surface pb-10'>
      <Navbar title='SELECT YOUR TA' showBack />
      
      <ScrollView scrollY className='h-screen pt-24 px-6'>
        <View className='mb-8'>
          <Text className='font-space text-xs tracking-[0.3em] uppercase mimo-primary block mb-2 opacity-80'>
            Private Concierge
          </Text>
          <Text className='font-space text-3xl font-bold mimo-ivory block mb-2 tracking-tighter uppercase'>
            EXCLUSIVITY STARTS HERE.
          </Text>
          <Text className='font-vietnam text-xs text-mimo-on-surface-variant block leading-relaxed'>
            Choose a dedicated marketing manager to handle your VIP arrangements, table bookings, and custom requests.
          </Text>
        </View>

        <View className='flex flex-col'>
          {prManagers.map((pr) => (
            <PRCard 
              key={pr.id}
              name={pr.name}
              role={pr.role}
              imageUrl={pr.imageUrl}
              tags={pr.tags}
              isBound={boundPRId === pr.id}
              onSelect={() => handleSelectPR(pr.id, pr.name)}
            />
          ))}
        </View>

        <View className='mt-10 mb-20 text-center opacity-30'>
          <Text className='font-space text-[10px] text-mimo-on-surface uppercase tracking-[0.5em]'>
            MIMO EXCLUSIVE NETWORK
          </Text>
        </View>
      </ScrollView>

      <LoginModal 
        isOpen={showLoginModal} 
        onClose={handleCloseModal} 
        onSuccess={handleLoginSuccess} 
      />
    </View>
  )
}
