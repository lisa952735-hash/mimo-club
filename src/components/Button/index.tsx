import React from 'react';
import { View, Text } from '@tarojs/components';
import classNames from 'classnames';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className,
  disabled 
}) => {
  const baseStyles = 'flex items-center justify-center rounded-md font-space transition-all duration-300 py-3 px-6 text-sm tracking-widest uppercase font-bold';
  
  const variants = {
    primary: 'bg-mimo-primary text-mimo-on-primary shadow-glow-gold hover:opacity-90 active:scale-95',
    secondary: 'bg-transparent border-1 border-mimo-primary text-mimo-primary hover:bg-mimo-primary hover:text-mimo-on-primary active:scale-95',
    ghost: 'bg-transparent text-mimo-ivory hover:bg-white/10 active:scale-95'
  };

  return (
    <View 
      className={classNames(baseStyles, variants[variant], className, { 'opacity-50 pointer-events-none': disabled })}
      onClick={!disabled ? onClick : undefined}
    >
      <Text>{children}</Text>
    </View>
  );
};

export default Button;
