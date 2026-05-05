import React, { useState } from 'react';
import { View, Text, ScrollView, Image, Swiper, SwiperItem } from '@tarojs/components';
import Taro from '@tarojs/taro';
import PackageCard from '../../components/PackageCard';
import OrderCard from '../../components/OrderCard';
import Icon from '../../components/Icon';
import classNames from 'classnames';

// Importing real assets
import heroImage from '../../assets/hero_real.png';
import packageImage from '../../assets/package_real.png';
import snacksImage from '../../assets/snacks_real.png';
import beerImage from '../../assets/beer_real.png';
import liquorImage from '../../assets/liquor_real.png';
import wineImage from '../../assets/wine_real.png';
import seatMapImage from '../../assets/seat_map.png';

import { SEAT_DATA } from '../../data/seats';

const Index: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [activeCategory, setActiveCategory] = useState('洋酒');
  const [selectedSeatId, setSelectedSeatId] = useState<string | null>(null);

  const selectedSeat = SEAT_DATA.find(s => s.id === selectedSeatId);

  const handleCustomerService = () => {
    Taro.showToast({
      title: '正在接入企业微信客服...',
      icon: 'none'
    });
  };

  const categories = ['餐巾纸', '啤酒', '洋酒', '红酒', '饮料', '小吃零食', '果盘', '香烟'];

  const menuData = {
    '餐巾纸': [
      { name: '亲肤柔纸巾', price: '10', desc: '高品质长绒棉，触感如丝般顺滑', image: snacksImage },
      { name: 'MIMO 定制湿巾', price: '20', desc: '含芦荟精华，清爽去油腻', image: snacksImage }
    ],
    '啤酒': [
      { name: '百威 Budweiser', price: '48', desc: '经典美式拉格，口感清爽', image: beerImage },
      { name: '喜力 Heineken', price: '58', desc: '荷兰原装进口，麦香浓郁', image: beerImage },
      { name: '科罗娜 Corona', price: '55', desc: '搭配青柠，畅享墨西哥风情', image: beerImage },
      { name: '嘉士伯 Carlsberg', price: '52', desc: '丹麦皇室御用品牌', image: beerImage }
    ],
    '洋酒': [
      { name: '轩尼诗 Hennessy VSOP', price: '1680', desc: '经典干邑，果香与橡木味的完美平衡', image: liquorImage },
      { name: '马爹利蓝带 Martell', price: '2280', desc: '干邑艺术的巅峰之作', image: liquorImage },
      { name: '麦卡伦 Macallan 12Y', price: '1880', desc: '单一麦芽威士忌，雪莉桶陈酿', image: liquorImage },
      { name: '人头马路易十三', price: '38800', desc: '生命之水的极致典范', image: liquorImage }
    ],
    '红酒': [
      { name: '拉菲珍藏 Lafite', price: '3280', desc: '源自波尔多名庄，口感优雅细腻', image: wineImage },
      { name: '奔富 Penfolds Bin 389', price: '1280', desc: '“小葛兰许”，澳洲红酒标杆', image: wineImage },
      { name: '蒙特斯 Montes Alpha', price: '680', desc: '智利顶级干红，单宁丝滑', image: wineImage },
      { name: '红魔鬼 Casillero', price: '380', desc: '性价比之选，果味浓郁', image: wineImage }
    ],
    '饮料': [
      { name: '巴黎水 Perrier', price: '38', desc: '天然气泡水，清新解腻', image: snacksImage },
      { name: '红牛 Red Bull', price: '45', desc: '能量之源，夜店必备', image: snacksImage },
      { name: '屈臣氏苏打水', price: '25', desc: '调酒黄金搭档', image: snacksImage },
      { name: '依云矿泉水', price: '30', desc: '源自阿尔卑斯山，纯净天然', image: snacksImage }
    ],
    '小吃零食': [
      { name: '进口腰果', price: '68', desc: '低温烘培，香脆可口', image: snacksImage },
      { name: '香酥薯条', price: '58', desc: '现炸酥脆，配秘制蘸酱', image: snacksImage },
      { name: '精选肉脯', price: '88', desc: '地道工艺，嚼劲十足', image: snacksImage }
    ],
    '果盘': [
      { name: '豪华时令果盘', price: '388', desc: '包含澳洲芒果、智利车厘子等顶级鲜果', image: snacksImage },
      { name: '精品西瓜盘', price: '128', desc: '冰镇清甜，消暑解渴', image: snacksImage }
    ],
    '香烟': [
      { name: '中华 (硬)', price: '80', desc: '经典国烟，品质保障', image: liquorImage },
      { name: '黄鹤楼 (1916)', price: '150', desc: '高端定制，口感醇厚', image: liquorImage }
    ]
  };

  const renderHome = () => (
    <View className='px-6 pt-28 pb-10'>
      {/* Section Header */}
      <View className='mb-8'>
        <Text className='text-headline-lg text-gradient-bronze block font-space'>本店推荐</Text>
        <Text className='text-sm mimo-on-surface-variant mt-2 block font-vietnam'>为您提供全方位的尊享社交服务</Text>
      </View>

      <View className='relative h-80 w-full rounded-xl overflow-hidden mb-8 atmospheric-glow'>
        <Swiper className='h-full w-full' indicatorDots indicatorActiveColor='#ecbf88' autoplay>
          <SwiperItem>
            <View className='relative h-full w-full'>
              <Image src={heroImage} mode='aspectFill' className='w-full h-full' />
              <View className='absolute inset-0' style={{ background: 'linear-gradient(to top, rgba(19, 20, 7, 0.9) 0%, rgba(19, 20, 7, 0) 50%)' }} />
              <View className='absolute bottom-8 left-8 right-8'>
                <Text className='text-label-sm mimo-primary uppercase block mb-1'>当前热荐</Text>
                <Text className='text-headline-lg mimo-ivory block font-space'>黑夜的优雅艺术</Text>
              </View>
            </View>
          </SwiperItem>
          <SwiperItem>
            <View className='relative h-full w-full'>
              <Image src={packageImage} mode='aspectFill' className='w-full h-full' />
              <View className='absolute inset-0' style={{ background: 'linear-gradient(to top, rgba(19, 20, 7, 0.9) 0%, rgba(19, 20, 7, 0) 50%)' }} />
              <View className='absolute bottom-8 left-8 right-8'>
                <Text className='text-label-sm mimo-primary uppercase block mb-1'>专属通道</Text>
                <Text className='text-headline-lg mimo-ivory block font-space'>尊享 VVIP 社交空间</Text>
              </View>
            </View>
          </SwiperItem>
        </Swiper>
      </View>

      <View className='mb-10'>
        <View className='flex-between items-end mb-6'>
          <View>
            <Text className='text-headline-lg mimo-primary tracking-wider uppercase block font-space'>酒水套餐</Text>
            <Text className='text-xs mimo-on-surface-variant block font-vietnam'>精选尊享饮酒体验</Text>
          </View>
          <View className='flex items-center gap-1 opacity-80'>
            <Text className='mimo-primary text-label-sm font-bold'>查看全部</Text>
            <Icon name='arrow_forward' size={16} color='#ecbf88' />
          </View>
        </View>

        <View className='flex-col space-y-6'>
          <PackageCard title='至尊黑金臻选' price='8,888' image={packageImage} description='包含 2瓶 酩悦香槟，1瓶 轩尼诗 XO，顶级果盘及精选调饮。' />
          <PackageCard title='翡翠天空之城' price='12,800' image={heroImage} description='包含 3瓶 雪树伏特加，2瓶 凯歌香槟，专属管家式服务。' />
        </View>
      </View>
    </View>
  );

  const renderOrdering = () => (
    <View className='flex h-full w-full' style={{ flexDirection: 'row', display: 'flex' }}>
      {/* Left Sidebar Category Menu */}
      <ScrollView scrollY className='h-full bg-surface-container border-r border-primary-10 p-2' style={{ width: '160rpx', flexShrink: 0 }}>
        <View>
          {categories.map(cat => (
            <View 
              key={cat} 
              className={`rounded-xl flex-center text-center transition-all`}
              style={{ 
                height: '100rpx',
                marginBottom: '24rpx',
                backgroundColor: activeCategory === cat ? '#ecbf88' : 'rgba(236, 191, 136, 0.05)',
                border: activeCategory === cat ? 'none' : '1px solid rgba(236, 191, 136, 0.1)',
                boxShadow: activeCategory === cat ? '0 8rpx 20rpx rgba(236, 191, 136, 0.3)' : 'none'
              }}
              onClick={() => setActiveCategory(cat)}
            >
              <Text 
                className={`text-sm font-bold leading-tight ${activeCategory === cat ? 'mimo-on-primary' : 'mimo-on-surface-variant opacity-80'}`}
              >
                {cat}
              </Text>
            </View>
          ))}
        </View>
        <View style={{ height: '140rpx' }} />
      </ScrollView>

      {/* Right Product List Area */}
      <ScrollView scrollY className='h-full flex-1' style={{ backgroundColor: '#0e0f03' }}>
        <View className='p-6'>
          <View className='mb-8'>
            <Text className='text-headline-md mimo-primary font-space font-bold uppercase tracking-[0.2em]'>{activeCategory}</Text>
            <View className='h-px bg-primary-20 w-16 mt-2' />
          </View>
          
          <View className='grid grid-cols-1 gap-8'>
            {menuData[activeCategory].map((item, i) => (
              <View key={i} className='glass-surface rounded-2xl overflow-hidden flex-col atmospheric-glow border border-primary-10'>
                <View className='w-full relative overflow-hidden' style={{ height: '448rpx' }}>
                  <Image src={item.image} mode='aspectFill' className='w-full h-full' style={{ display: 'block' }} />
                  <View className='absolute top-4 left-4 py-1 px-4 glass-surface rounded-full border border-primary-20' style={{ zIndex: 10 }}>
                    <Text className='mimo-primary text-micro font-bold'>精品推荐</Text>
                  </View>
                </View>
                <View className='h-2' /> {/* Spacer to prevent overlap */}
                <View className='p-5'>
                  <Text className='text-base mimo-ivory block font-bold mb-1'>{item.name}</Text>
                  <Text className='text-xs mimo-on-surface-variant opacity-60 block mb-6 leading-relaxed'>{item.desc}</Text>
                  <View className='flex-between'>
                    <View className='flex items-baseline'>
                      <Text className='text-xs mimo-primary font-bold mr-1'>¥</Text>
                      <Text className='text-xl mimo-primary font-space font-bold'>{item.price}</Text>
                    </View>
                    <View className='py-2 px-6 rounded-full bg-primary flex-center atmospheric-glow'>
                      <Text className='mimo-on-primary text-xs font-bold'>加入购物车</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
          <View style={{ height: '160rpx' }} />
        </View>
      </ScrollView>
    </View>
  );

  const renderMarketing = () => (
    <View className='px-container-padding py-8'>
      <View className='mb-gutter'>
        <Text className='text-headline-md mimo-primary block font-space'>精选营销</Text>
        <Text className='text-xs mimo-on-surface-variant opacity-60 mt-1 block font-vietnam'>专属 PR 服务经理</Text>
      </View>
      <View className='grid grid-cols-1 gap-6'>
        {[1, 2].map(i => (
          <View key={i} className='glass-surface p-4 rounded-xl flex gap-4'>
            <View className='w-24 h-24 rounded-lg bg-primary-10 flex-center overflow-hidden'>
              <Image src={heroImage} mode='aspectFill' className='w-full h-full' />
            </View>
            <View className='flex-1 justify-center'>
              <Text className='text-lg mimo-ivory block font-bold'>营销经理 {i}</Text>
              <Text className='text-xs mimo-on-surface-variant opacity-60 block mt-1'>为您提供最专业的订座、接车及派对策划服务</Text>
              <View className='mt-3 py-1 px-4 border border-primary rounded-full inline-block'>
                <Text className='mimo-primary text-xs'>立即咨询</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  const renderBooking = () => (
    <View className='px-container-padding py-8'>
      <View className='mb-gutter'>
        <Text className='text-headline-md mimo-primary block font-space'>在线订座</Text>
        <Text className='text-xs mimo-on-surface-variant opacity-60 mt-1 block font-vietnam'>选择您心仪的专属席位</Text>
      </View>

      {/* Inlined Seat Map Logic for Maximum Reliability */}
      <View className='relative w-full rounded-2xl overflow-hidden border border-primary-20' style={{ height: '1250rpx', backgroundColor: '#0e0f03' }}>
        <Image 
          src={seatMapImage} 
          mode='aspectFill' 
          className='absolute inset-0 w-full h-full opacity-60' 
        />
        
        {/* Seat Nodes */}
        {SEAT_DATA.map(seat => (
          <View
            key={seat.id}
            className='absolute flex-center'
            style={{ 
              left: `${seat.x}%`, 
              top: `${seat.y}%`,
              width: '50rpx',
              height: '50rpx',
              transform: 'translate(-50%, -50%)',
              zIndex: 100
            }}
            onClick={() => seat.status === 'available' && setSelectedSeatId(seat.id)}
          >
            <View 
              className={classNames('w-7 h-7 rounded-full border flex-center transition-all', {
                'border-primary glow-gold bg-primary': selectedSeatId === seat.id,
                'border-primary-40 bg-background-40': seat.status === 'available' && selectedSeatId !== seat.id,
                'border-ivory-20 opacity-30': seat.status === 'sold',
                'border-yellow-500-40': seat.status === 'locked'
              })}
            >
              <Text className={classNames('text-[12rpx] font-bold font-space', {
                'text-[#462b02]': selectedSeatId === seat.id,
                'mimo-primary': seat.status === 'available' && selectedSeatId !== seat.id,
                'mimo-ivory opacity-30': seat.status === 'sold'
              })}>{seat.name}</Text>
            </View>
          </View>
        ))}

        {/* Legend */}
        <View className='absolute bottom-6 left-6 right-6 flex-around p-3 glass-surface rounded-xl border border-primary-10' style={{ zIndex: 200 }}>
          <View className='flex items-center gap-2'>
            <View className='w-2 h-2 rounded-full border border-primary-40' />
            <Text className='text-[18rpx] mimo-ivory opacity-60'>可选席位</Text>
          </View>
          <View className='flex items-center gap-2'>
            <View className='w-2 h-2 rounded-full bg-primary glow-gold' />
            <Text className='text-[18rpx] mimo-primary font-bold'>当前选中</Text>
          </View>
          <View className='flex items-center gap-2'>
            <View className='w-2 h-2 rounded-full border border-ivory-20 opacity-30' />
            <Text className='text-[18rpx] mimo-ivory opacity-30'>席位已售</Text>
          </View>
        </View>
      </View>

      {selectedSeat ? (
        <View className='mt-8 glass-surface p-6 rounded-2xl border border-primary-20 atmospheric-glow animate-fade-in'>
          <View className='flex-between mb-6'>
            <View>
              <Text className='text-micro mimo-primary uppercase tracking-[0.2em] block mb-1'>已选中席位</Text>
              <Text className='text-2xl mimo-ivory font-space font-bold'>{selectedSeat.name}</Text>
            </View>
            <View className='text-right'>
              <Text className='text-micro mimo-on-surface-variant opacity-60 block mb-1'>最低消费</Text>
              <Text className='text-lg mimo-primary font-space font-bold'>{selectedSeat.minSpend}</Text>
            </View>
          </View>

          <View className='grid grid-cols-2 gap-4 mb-8'>
            <View className='py-3 px-4 bg-primary-5 rounded-xl border border-primary-10'>
              <Text className='text-[18rpx] mimo-on-surface-variant block mb-1'>席位类型</Text>
              <Text className='text-sm mimo-ivory font-bold'>{selectedSeat.type}</Text>
            </View>
            <View className='py-3 px-4 bg-primary-5 rounded-xl border border-primary-10'>
              <Text className='text-[18rpx] mimo-on-surface-variant block mb-1'>最佳视野</Text>
              <Text className='text-sm mimo-ivory font-bold'>舞台正面</Text>
            </View>
          </View>

          <View className='w-full py-4 metallic-gradient flex-center rounded-xl atmospheric-glow' onClick={() => Taro.showToast({ title: '预约成功，经理稍后联系您', icon: 'success' })}>
            <Text className='font-bold text-sm' style={{ color: '#462b02' }}>立即预订席位</Text>
          </View>
        </View>
      ) : (
        <View className='mt-8 glass-surface p-10 rounded-2xl border border-primary-10 flex-center flex-col opacity-60'>
          <Icon name='event_seat' size={48} />
          <Text className='mimo-ivory mt-4 text-center text-sm'>点击上方地图选择您的席位</Text>
        </View>
      )}
    </View>
  );

  const renderOrders = () => (
    <View className='px-container-padding py-8'>
      <View className='mb-gutter'>
        <Text className='text-headline-md mimo-primary block font-space'>历史订单</Text>
        <Text className='text-xs mimo-on-surface-variant opacity-60 mt-1 block font-vietnam'>您的专属消费记录</Text>
      </View>
      <OrderCard id='MM-2024-001' date='2024-05-03 21:00' title='翡翠天空之城套餐' amount='12,800' status='已完成' />
      <OrderCard id='MM-2024-002' date='2024-05-04 22:30' title='至尊黑金臻选套餐' amount='8,888' status='待支付' />
    </View>
  );

  const renderProfile = () => (
    <View className='px-container-padding py-8'>
      <View className='flex-center flex-col pt-10'>
        <View className='w-24 h-24 rounded-full border-2 border-primary p-1 overflow-hidden'>
          <Image src={heroImage} mode='aspectFill' className='w-full h-full' />
        </View>
        <Text className='text-headline-md mimo-ivory mt-4 font-space'>VIP 用户</Text>
        <Text className='text-xs mimo-primary opacity-70'>金卡尊享会员</Text>
      </View>
      
      <View className='mt-12 space-y-4'>
        <View className='mb-2'>
          <Text className='text-label-sm mimo-primary uppercase opacity-60'>角色切换 (测试专用)</Text>
        </View>
        <View className='glass-surface px-6 py-5 rounded-xl flex-between border border-primary-20' onClick={() => Taro.navigateTo({ url: '/pages/m-dashboard/index' })}>
          <View className='flex items-center gap-3'>
            <Icon name='campaign' size={20} />
            <Text className='mimo-ivory text-sm'>进入营销端后台</Text>
          </View>
          <Icon name='arrow_forward' size={16} color='#ecbf88' />
        </View>
        <View className='glass-surface px-6 py-5 rounded-xl flex-between border border-primary-20' onClick={() => Taro.navigateTo({ url: '/pages/b-admin/index' })}>
          <View className='flex items-center gap-3'>
            <Icon name='event_seat' size={20} />
            <Text className='mimo-ivory text-sm'>进入商户端管理</Text>
          </View>
          <Icon name='arrow_forward' size={16} color='#ecbf88' />
        </View>

        <View className='mt-8 mb-2'>
          <Text className='text-label-sm mimo-primary uppercase opacity-60'>个人设置</Text>
        </View>
        {['个人资料', '会员权益', '消息中心', '通用设置'].map(item => (
          <View key={item} className='glass-surface px-6 py-5 rounded-xl flex-between'>
            <Text className='mimo-ivory text-sm'>{item}</Text>
            <Icon name='arrow_forward' size={16} color='#ecbf88' />
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <View className='bg-background' style={{ height: '100vh', width: '100vw', position: 'relative', overflow: 'hidden' }}>
      <View className='emerald-glow'></View>
      <View className='header-original' style={{ justifyContent: 'space-between', position: 'relative' }}>
        <View className='mimo-primary' onClick={() => {}} style={{ display: 'flex', alignItems: 'center' }}>
          <Icon name='menu' size={28} />
        </View>
        
        <View className='absolute left-0 right-0 pointer-events-none flex-center' style={{ top: 0, bottom: 0 }}>
          <Text className='mimo-logo-original' style={{ flex: 'none' }}>MIMO</Text>
        </View>

        <View className='mimo-primary' onClick={handleCustomerService} style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: '10rpx' }}>
          <Icon name='headset' size={28} />
        </View>
      </View>

      <View style={{ position: 'absolute', top: '160rpx', bottom: '120rpx', left: 0, right: 0, zIndex: 1 }}>
        {activeTab === 'home' && (
          <ScrollView scrollY enhanced showScrollbar={false} className='h-full w-full'>
            {renderHome()}
          </ScrollView>
        )}
        {activeTab === 'ordering' && renderOrdering()}
        {activeTab === 'marketing' && <ScrollView scrollY enhanced showScrollbar={false} className='h-full w-full'>{renderMarketing()}</ScrollView>}
        {activeTab === 'booking' && <ScrollView scrollY enhanced showScrollbar={false} className='h-full w-full'>{renderBooking()}</ScrollView>}
        {activeTab === 'orders' && <ScrollView scrollY enhanced showScrollbar={false} className='h-full w-full'>{renderOrders()}</ScrollView>}
        {activeTab === 'profile' && <ScrollView scrollY enhanced showScrollbar={false} className='h-full w-full'>{renderProfile()}</ScrollView>}
      </View>

      {/* Bottom Navigation */}
      <View className='bg-surface' style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '120rpx', zIndex: 1000, paddingBottom: 'env(safe-area-inset-bottom)', borderTop: '1px solid rgba(236, 191, 136, 0.1)' }}>
        <View className='flex-around h-full px-4'>
          {[
            { id: 'home', icon: 'nightlife', label: '首页' },
            { id: 'ordering', icon: 'shopping_bag', label: '点单' },
            { id: 'marketing', icon: 'campaign', label: '营销' },
            { id: 'booking', icon: 'event_seat', label: '订座' },
            { id: 'orders', icon: 'receipt_long', label: '订单' },
            { id: 'profile', icon: 'person', label: '我的' }
          ].map(tab => (
            <View 
              key={tab.id}
              className={`flex-col items-center flex-1 py-2 ${activeTab === tab.id ? 'mimo-primary' : 'opacity-40'}`} 
              onClick={() => setActiveTab(tab.id as any)}
            >
              <Icon name={tab.icon as any} size={24} color={activeTab === tab.id ? '#ecbf88' : '#d3c4b6'} />
              <Text className='text-[20rpx] font-bold mt-1' style={{ color: activeTab === tab.id ? '#ecbf88' : '#d3c4b6' }}>{tab.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default Index;
