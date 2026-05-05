import React from 'react';
import { View, Text, Button as TaroButton } from '@tarojs/components';
import GlassCard from '../GlassCard';
import Button from '../Button';
import './index.scss';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  if (!isOpen) return null;

  const handleGetPhoneNumber = (e) => {
    if (e.detail.errMsg === 'getPhoneNumber:ok') {
      console.log('Phone number encrypted data:', e.detail.encryptedData);
      // Simulating success
      onSuccess();
    } else {
      console.log('User denied phone number authorization');
    }
  };

  return (
    <View className='fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/80 backdrop-blur-sm'>
      <GlassCard glow className='w-full p-8 relative flex flex-col items-center'>
        <View className='absolute top-4 right-4' onClick={onClose}>
          <Text className='mimo-on-surface-variant text-xl'>×</Text>
        </View>

        <View className='mb-6 text-center'>
          <Text className='font-space text-xs tracking-[0.2em] uppercase mimo-primary block mb-2'>
            Authentication Required
          </Text>
          <Text className='font-space text-2xl font-bold mimo-ivory block mb-4'>
            UNLOCK EXCLUSIVITY
          </Text>
          <Text className='font-vietnam text-sm text-mimo-on-surface-variant block'>
            Sign in to access premium booking features and bind with your private PR manager.
          </Text>
        </View>

        <TaroButton 
          openType='getPhoneNumber' 
          onGetPhoneNumber={handleGetPhoneNumber}
          className='w-full bg-mimo-primary text-mimo-on-primary rounded-md py-3 px-6 text-sm tracking-widest uppercase font-bold shadow-glow-gold'
          style={{ border: 'none', lineHeight: 'normal' }}
        >
          WHATSAPP / PHONE LOGIN
        </TaroButton>

        <Button variant='ghost' onClick={onClose} className='mt-4'>
          LATER
        </Button>
      </GlassCard>
    </View>
  );
};

export default LoginModal;
