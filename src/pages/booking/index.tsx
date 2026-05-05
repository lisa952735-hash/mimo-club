import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import Navbar from '../../components/Navbar'
import GlassCard from '../../components/GlassCard'
import Button from '../../components/Button'
import SeatMap, { Seat } from '../../components/SeatMap'
import ThreeVenue from '../../components/ThreeVenue'
import './index.scss'

const MOCK_SEATS: Seat[] = [
  { id: '1', name: 'V01', status: 'available', type: 'VVIP', minSpend: 8888, x: 50, y: 15 },
  { id: '2', name: 'V02', status: 'available', type: 'VVIP', minSpend: 8888, x: 25, y: 25 },
  { id: '3', name: 'V03', status: 'locked', type: 'VVIP', minSpend: 8888, x: 75, y: 25 },
  { id: '4', name: 'A01', status: 'available', type: 'VIP', minSpend: 5000, x: 20, y: 50 },
  { id: '5', name: 'A02', status: 'sold', type: 'VIP', minSpend: 5000, x: 40, y: 50 },
  { id: '6', name: 'A03', status: 'available', type: 'VIP', minSpend: 5000, x: 60, y: 50 },
  { id: '7', name: 'A04', status: 'available', type: 'VIP', minSpend: 5000, x: 80, y: 50 },
  { id: '8', name: 'B01', status: 'available', type: 'TABLE', minSpend: 2000, x: 30, y: 75 },
  { id: '9', name: 'B02', status: 'available', type: 'TABLE', minSpend: 2000, x: 50, y: 75 },
  { id: '10', name: 'B03', status: 'available', type: 'TABLE', minSpend: 2000, x: 70, y: 75 },
];

export default function Booking() {
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  const handleSelectSeat = (seat: Seat) => {
    setSelectedSeat(seat);
  };

  return (
    <View className='min-h-screen bg-mimo-surface pb-10'>
      <Navbar title='RESERVE YOUR TABLE' showBack />
      
      <ScrollView scrollY className='h-screen pt-24 px-6'>
        <View className='mb-8'>
          <Text className='font-space text-xs tracking-[0.3em] uppercase mimo-primary block mb-2 opacity-80'>
            Floor Plan
          </Text>
          <Text className='font-space text-3xl font-bold mimo-ivory block mb-2 tracking-tighter uppercase'>
            SELECT YOUR SPOT.
          </Text>
          <View className='flex items-center gap-4 mt-4'>
            <View className='flex items-center gap-2'>
              <View className='w-2 h-2 bg-mimo-primary rounded-full' />
              <Text className='text-[10px] text-mimo-on-surface-variant font-space uppercase'>Available</Text>
            </View>
            <View className='flex items-center gap-2'>
              <View className='w-2 h-2 bg-yellow-500 rounded-full' />
              <Text className='text-[10px] text-mimo-on-surface-variant font-space uppercase'>Locked</Text>
            </View>
            <View className='flex items-center gap-2'>
              <View className='w-2 h-2 bg-red-900 rounded-full' />
              <Text className='text-[10px] text-mimo-on-surface-variant font-space uppercase'>Sold</Text>
            </View>
          </View>
        </View>

        {/* View Mode Toggle */}
        <View className='flex justify-center gap-4 mb-8'>
          <View 
            className={`px-6 py-2 rounded-full border-1 transition-all ${viewMode === '2d' ? 'bg-mimo-primary border-mimo-primary' : 'bg-transparent border-white/10'}`}
            onClick={() => setViewMode('2d')}
          >
            <Text className={`font-space text-[10px] font-bold tracking-[0.2em] uppercase ${viewMode === '2d' ? 'text-black' : 'text-mimo-on-surface-variant'}`}>2D MAP</Text>
          </View>
          <View 
            className={`px-6 py-2 rounded-full border-1 transition-all ${viewMode === '3d' ? 'bg-mimo-primary border-mimo-primary' : 'bg-transparent border-white/10'}`}
            onClick={() => setViewMode('3d')}
          >
            <Text className={`font-space text-[10px] font-bold tracking-[0.2em] uppercase ${viewMode === '3d' ? 'text-black' : 'text-mimo-on-surface-variant'}`}>3D WALKTHROUGH</Text>
          </View>
        </View>

        {/* Conditional View */}
        {viewMode === '2d' ? (
          <SeatMap 
            seats={MOCK_SEATS} 
            selectedSeatId={selectedSeat?.id || null} 
            onSelect={handleSelectSeat} 
          />
        ) : (
          <ThreeVenue />
        )}

        {/* Selected Seat Details Panel */}
        <View className='mt-8 mb-20'>
          {selectedSeat ? (
            <GlassCard glow className='p-6 border-mimo-primary/30'>
              <View className='flex justify-between items-start mb-4'>
                <View>
                  <Text className='font-space text-xs tracking-widest uppercase mimo-primary block mb-1'>
                    {selectedSeat.type}
                  </Text>
                  <Text className='font-space text-3xl font-bold mimo-ivory'>TABLE {selectedSeat.name}</Text>
                </View>
                <View className='text-right'>
                  <Text className='font-space text-xs text-mimo-on-surface-variant uppercase block mb-1'>Min Spend</Text>
                  <Text className='font-space text-2xl font-bold mimo-primary'>¥{selectedSeat.minSpend}</Text>
                </View>
              </View>
              <Text className='font-vietnam text-xs text-mimo-on-surface-variant block mb-6 leading-relaxed'>
                This table requires a minimum spend of ¥{selectedSeat.minSpend}. Premium location with direct line of sight to the DJ booth.
              </Text>
              <Button 
                variant='primary' 
                className='w-full'
                onClick={() => Taro.navigateTo({ url: '/pages/order-detail/index' })}
              >
                CONFIRM SELECTION
              </Button>
            </GlassCard>
          ) : (
            <View className='p-10 border-1 border-dashed border-white/10 rounded-xl flex items-center justify-center'>
              <Text className='font-space text-xs text-mimo-on-surface-variant uppercase tracking-widest'>
                Tap a table to view details
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  )
}
