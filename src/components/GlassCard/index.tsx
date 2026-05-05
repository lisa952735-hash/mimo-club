import React from 'react';
import { View } from '@tarojs/components';
import classNames from 'classnames';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  highlight?: boolean;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className, 
  glow = false,
  highlight = true,
  onClick
}) => {
  return (
    <View 
      className={classNames(
        'glass-surface overflow-hidden',
        { 'atmospheric-glow': glow },
        { 'gold-border-highlight': highlight },
        className
      )}
      onClick={onClick}
    >
      {children}
    </View>
  );
};

export default GlassCard;
