import React from 'react';
import { View } from '@tarojs/components';

interface IconProps {
  name: 'menu' | 'notifications' | 'arrow_forward' | 'nightlife' | 'campaign' | 'event_seat' | 'receipt_long' | 'person' | 'shopping_bag' | 'liquor' | 'restaurant' | 'headset';
  size?: number;
  color?: string;
  className?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = '#ecbf88', className }) => {
  const icons = {
    menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
    notifications: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
    arrow_forward: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
    nightlife: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z',
    campaign: 'M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z',
    event_seat: 'M4 18v3h3v-3h10v3h3v-3h1c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2h-1V5c0-1.1-.9-2-2-2H7c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v7c0 1.1.9 2 2 2h1z',
    receipt_long: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z',
    person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
    shopping_bag: 'M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2H10c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z',
    liquor: 'M3 14c0 1.3.84 2.4 2 2.82V20H3v2h6v-2H7v-3.18c1.16-.41 2-1.51 2-2.82v-2H3v2zm2-2h2v2H5v-2zm15 1c-.13 0-.25.01-.38.02L18 7.4V4h1V2H9v2h1v3.4l-1.62 5.62c-.13-.01-.25-.02-.38-.02-2.21 0-4 1.79-4 4v5h14v-5c0-2.21-1.79-4-4-4zM12 4h4v3h-4V4zm4.4 15.5l-1.4 1.4-1.4-1.4-1.4 1.4-1.4-1.4-1.4 1.4-1.4-1.4L6.6 21H17.4l-1-1.5z',
    restaurant: 'M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z',
    headset: 'M12 1c-4.97 0-9 4.03-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7c0-4.97-4.03-9-9-9z'
  };

  const svgString = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="${icons[name]}" fill="${color}"/></svg>`;
  const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;

  return (
    <View 
      className={className}
      style={{ 
        width: `${size}px`, 
        height: `${size}px`, 
        backgroundImage: `url('${dataUri}')`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'contain',
        backgroundPosition: 'center'
      }}
    />
  );
};

export default Icon;
