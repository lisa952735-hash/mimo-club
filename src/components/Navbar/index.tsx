import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classNames from 'classnames';

interface NavbarProps {
  title?: string;
  showBack?: boolean;
  className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ 
  title, 
  showBack = false,
  className 
}) => {
  const handleBack = () => {
    Taro.navigateBack();
  };

  return (
    <View className={classNames('fixed top-0 left-0 right-0 z-50 pt-12 pb-4 px-6 glass-surface rounded-none border-t-0 border-x-0', className)}>
      <View className='flex items-center justify-between relative'>
        {showBack && (
          <View className='absolute left-0 p-2 -ml-2' onClick={handleBack}>
            <Text className='mimo-primary font-space text-lg'>←</Text>
          </View>
        )}
        <View className='flex-1 flex justify-center'>
          <Text className='font-space text-sm tracking-[0.2em] uppercase font-bold mimo-on-surface'>
            {title || 'MIMO'}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Navbar;
