export interface Brand {
  id: string
  name: string
  svgPath: string
  filterColor: string
  bodyColor: string
  bandColor: string
  bandText: string
  bandTextColor: string
  description: string
}

export const BRANDS: Brand[] = [
  {
    id: 'zhonghua',
    name: '中华',
    svgPath: '/cigarettes/zhonghua.svg',
    filterColor: '#C8860A',
    bodyColor: '#F5F0E8',
    bandColor: '#D4001A',
    bandText: '中华',
    bandTextColor: '#FFD700',
    description: '上海烟草 · 经典红色',
  },
  {
    id: 'liqun',
    name: '利群',
    svgPath: '/cigarettes/liqun.svg',
    filterColor: '#B87333',
    bodyColor: '#FAFAF5',
    bandColor: '#1B4F8A',
    bandText: '利群',
    bandTextColor: '#FFFFFF',
    description: '杭州烟草 · 典雅蓝色',
  },
  {
    id: 'furong',
    name: '芙蓉王',
    svgPath: '/cigarettes/furong.svg',
    filterColor: '#A0522D',
    bodyColor: '#F8F4EE',
    bandColor: '#8B0000',
    bandText: '芙蓉王',
    bandTextColor: '#FFD700',
    description: '湖南烟草 · 尊贵暗红',
  },
  {
    id: 'huangjinye',
    name: '黄金叶',
    svgPath: '/cigarettes/huangjinye.svg',
    filterColor: '#CD853F',
    bodyColor: '#FFFFF0',
    bandColor: '#DAA520',
    bandText: '黄金叶',
    bandTextColor: '#4A3000',
    description: '河南烟草 · 金色典范',
  },
  {
    id: 'nanjing',
    name: '南京',
    svgPath: '/cigarettes/nanjing.svg',
    filterColor: '#8B6914',
    bodyColor: '#F5F5F0',
    bandColor: '#2F4F4F',
    bandText: '南京',
    bandTextColor: '#FFD700',
    description: '南京烟草 · 墨绿沉稳',
  },
  {
    id: 'huanghelu',
    name: '黄鹤楼',
    svgPath: '/cigarettes/huanghelu.svg',
    filterColor: '#B8860B',
    bodyColor: '#FFFEF8',
    bandColor: '#8B4513',
    bandText: '黄鹤楼',
    bandTextColor: '#FFD700',
    description: '湖北烟草 · 楼阁棕金',
  },
]
