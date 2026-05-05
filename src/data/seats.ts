import { Seat } from '../components/SeatMap';

export const SEAT_DATA: Seat[] = [
  // A Zone (Inner Circle)
  { id: 'A01', name: 'A01', status: 'available', type: 'VVIP', minSpend: '¥5,000', x: 50, y: 40 },
  { id: 'A02', name: 'A02', status: 'available', type: 'VVIP', minSpend: '¥5,000', x: 45, y: 32 },
  { id: 'A03', name: 'A03', status: 'available', type: 'VVIP', minSpend: '¥5,000', x: 49, y: 27 },
  { id: 'A05', name: 'A05', status: 'available', type: 'VVIP', minSpend: '¥5,000', x: 58, y: 24 },
  { id: 'A06', name: 'A06', status: 'available', type: 'VVIP', minSpend: '¥5,000', x: 67, y: 26 },
  { id: 'A07', name: 'A07', status: 'sold', type: 'VVIP', minSpend: '¥5,000', x: 75, y: 32 },
  { id: 'A08', name: 'A08', status: 'available', type: 'VVIP', minSpend: '¥5,000', x: 76, y: 38 },
  { id: 'A09', name: 'A09', status: 'available', type: 'VVIP', minSpend: '¥5,000', x: 67, y: 42 },
  { id: 'A10', name: 'A10', status: 'available', type: 'VVIP', minSpend: '¥5,000', x: 58, y: 42 },

  // V Zone (Middle Ring)
  { id: 'V01', name: 'V01', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 40, y: 46 },
  { id: 'V02', name: 'V02', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 34, y: 39 },
  { id: 'V03', name: 'V03', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 32, y: 33 },
  { id: 'V05', name: 'V05', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 35, y: 26 },
  { id: 'V06', name: 'V06', status: 'sold', type: 'VIP', minSpend: '¥3,888', x: 41, y: 21 },
  { id: 'V07', name: 'V07', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 57, y: 17 },
  { id: 'V08', name: 'V08', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 67, y: 18 },
  { id: 'V09', name: 'V09', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 84, y: 23 },
  { id: 'V10', name: 'V10', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 87, y: 28 },
  { id: 'V11', name: 'V11', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 87, y: 35 },
  { id: 'V12', name: 'V12', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 87, y: 41 },
  { id: 'V15', name: 'V15', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 82, y: 46 },
  { id: 'V16', name: 'V16', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 68, y: 50 },
  { id: 'V17', name: 'V17', status: 'available', type: 'VIP', minSpend: '¥3,888', x: 53, y: 50 },

  // C Zone (Booths/Edge)
  { id: 'C01', name: 'C01', status: 'available', type: 'BOOTH', minSpend: '¥2,888', x: 85, y: 51 },
  { id: 'C02', name: 'C02', status: 'available', type: 'BOOTH', minSpend: '¥2,888', x: 84, y: 60 },
  { id: 'C03', name: 'C03', status: 'available', type: 'BOOTH', minSpend: '¥2,888', x: 68, y: 56 },
  { id: 'C05', name: 'C05', status: 'available', type: 'BOOTH', minSpend: '¥2,888', x: 48, y: 56 },
  { id: 'C06', name: 'C06', status: 'available', type: 'BOOTH', minSpend: '¥2,888', x: 25, y: 49 },
  { id: 'C07', name: 'C07', status: 'available', type: 'BOOTH', minSpend: '¥2,888', x: 19, y: 40 },
  { id: 'C08', name: 'C08', status: 'available', type: 'BOOTH', minSpend: '¥2,888', x: 19, y: 33 },

  // M Zone (Peripheral)
  { id: 'M01', name: 'M01', status: 'available', type: 'TABLE', minSpend: '¥1,288', x: 7, y: 40 },
  { id: 'M02', name: 'M02', status: 'available', type: 'TABLE', minSpend: '¥1,288', x: 8, y: 27 },
  { id: 'M03', name: 'M03', status: 'available', type: 'TABLE', minSpend: '¥1,288', x: 38, y: 16 },
  { id: 'M05', name: 'M05', status: 'available', type: 'TABLE', minSpend: '¥1,288', x: 88, y: 19 },

  // D Zone (Garden area - recalibrated to sit lower on the deck)
  { id: 'D01', name: 'D01', status: 'available', type: 'TABLE', minSpend: '¥888', x: 54, y: 81 },
  { id: 'D02', name: 'D02', status: 'available', type: 'TABLE', minSpend: '¥888', x: 69, y: 81 },
  { id: 'D03', name: 'D03', status: 'available', type: 'TABLE', minSpend: '¥888', x: 53, y: 87 },
  { id: 'D05', name: 'D05', status: 'available', type: 'TABLE', minSpend: '¥888', x: 68, y: 87 },
  { id: 'D06', name: 'D06', status: 'available', type: 'TABLE', minSpend: '¥888', x: 85, y: 84 },
  { id: 'D07', name: 'D07', status: 'available', type: 'TABLE', minSpend: '¥888', x: 85, y: 89 },
  { id: 'D08', name: 'D08', status: 'available', type: 'TABLE', minSpend: '¥888', x: 84, y: 95 },
  { id: 'D09', name: 'D09', status: 'available', type: 'TABLE', minSpend: '¥888', x: 67, y: 96 },
  { id: 'D10', name: 'D10', status: 'available', type: 'TABLE', minSpend: '¥888', x: 53, y: 96 },
  { id: 'D11', name: 'D11', status: 'available', type: 'TABLE', minSpend: '¥888', x: 44, y: 81 }
];
