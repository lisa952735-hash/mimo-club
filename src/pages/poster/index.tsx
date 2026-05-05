import { View, Text, Image, ScrollView } from '@tarojs/components'
import Navbar from '../../components/Navbar'
import Button from '../../components/Button'
import './index.scss'

const POSTER_BG = 'https://img.freepik.com/free-photo/abstract-dark-background-with-golden-light_23-2148815147.jpg';

export default function Poster() {
  const prInfo = {
    name: 'Sophia Chen',
    id: '007',
    role: 'Senior VIP Host'
  };

  return (
    <View className='min-h-screen bg-mimo-surface pb-10'>
      <Navbar title='MARKETING POSTER' showBack />
      
      <ScrollView scrollY className='h-screen pt-24 px-6 flex flex-col items-center'>
        <View className='text-center mb-8'>
          <Text className='font-space text-xs tracking-[0.3em] uppercase mimo-primary block mb-2 opacity-80'>
            Personal Branding
          </Text>
          <Text className='font-space text-2xl font-bold mimo-ivory block mb-2 tracking-tighter uppercase'>
            YOUR EXCLUSIVE INVITE.
          </Text>
        </View>

        {/* Poster Preview */}
        <View className='relative w-full aspect-[2/3] max-w-[340px] mx-auto rounded-2xl overflow-hidden shadow-glow-gold mb-10'>
          <Image src={POSTER_BG} mode='aspectFill' className='w-full h-full' />
          <View className='absolute inset-0 bg-black/40' />
          
          <View className='absolute inset-6 border-1 border-mimo-primary/30 flex flex-col items-center justify-between py-12 px-4'>
            <View className='text-center'>
              <Text className='font-space text-[10px] text-mimo-primary font-bold tracking-[0.5em] block mb-4 uppercase'>MIMO ELITE</Text>
              <Text className='font-space text-3xl font-bold mimo-ivory leading-none tracking-tighter uppercase mb-2'>BEYOND THE<br/>VELVET ROPE</Text>
              <View className='w-10 h-0.5 bg-mimo-primary mx-auto mb-6' />
            </View>

            <View className='text-center'>
              <Text className='font-space text-xs text-mimo-on-surface-variant uppercase tracking-widest block mb-1'>Personal Invitation from</Text>
              <Text className='font-space text-2xl font-bold mimo-ivory uppercase tracking-tight'>{prInfo.name}</Text>
              <Text className='font-space text-[10px] mimo-primary uppercase tracking-[0.3em] block mt-1'>{prInfo.role}</Text>
            </View>

            <View className='flex flex-col items-center'>
              {/* Mock QR Code */}
              <View className='w-24 h-24 bg-white p-2 rounded-lg mb-4'>
                <View className='w-full h-full border-2 border-black flex items-center justify-center'>
                  <Text className='text-[8px] text-black font-bold'>QR CODE</Text>
                </View>
              </View>
              <Text className='font-space text-[8px] text-mimo-on-surface-variant uppercase tracking-[0.3em]'>Scan to Bind with PR-{prInfo.id}</Text>
            </View>
          </View>

          {/* Decorative Corner */}
          <View className='absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-mimo-primary' />
          <View className='absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-mimo-primary' />
        </View>

        <View className='flex gap-4 w-full max-w-[340px] mx-auto mb-20'>
          <Button variant='primary' className='flex-1'>SAVE TO ALBUM</Button>
          <Button variant='secondary' className='flex-1'>SHARE TO CHAT</Button>
        </View>
      </ScrollView>
    </View>
  )
}
