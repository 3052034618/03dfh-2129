import type { Store, Script, CarTypeOption } from '@/types';

export const defaultStores: Store[] = [
  { id: '1', name: '迷雾推理社', address: '北京市朝阳区建国路88号' },
  { id: '2', name: '夜幕剧本杀', address: '北京市海淀区中关村大街1号' },
  { id: '3', name: '真相档案馆', address: '北京市西城区金融街15号' },
];

export const defaultScripts: Script[] = [
  { id: '1', name: '《窗边的女人》', type: '硬核推理', minPlayers: 6, maxPlayers: 6 },
  { id: '2', name: '《年轮》', type: '硬核推理', minPlayers: 5, maxPlayers: 5 },
  { id: '3', name: '《第二十二条校规》', type: '恐怖本', minPlayers: 7, maxPlayers: 7 },
  { id: '4', name: '《孤城》', type: '机制阵营', minPlayers: 7, maxPlayers: 7 },
  { id: '5', name: '《你好》', type: '情感沉浸', minPlayers: 6, maxPlayers: 6 },
  { id: '6', name: '《拆迁》', type: '欢乐机制', minPlayers: 10, maxPlayers: 10 },
  { id: '7', name: '《青楼》', type: '欢乐机制', minPlayers: 7, maxPlayers: 7 },
  { id: '8', name: '《漓川怪谈簿》', type: '硬核推理', minPlayers: 7, maxPlayers: 7 },
];

export const carTypeOptions: CarTypeOption[] = [
  { value: 'sedan', label: '轿车', seats: '4-5座' },
  { value: 'suv', label: 'SUV', seats: '5-7座' },
  { value: 'mpv', label: '商务车', seats: '7-9座' },
  { value: 'van', label: '面包车', seats: '7-11座' },
  { value: 'minibus', label: '小巴', seats: '14-22座' },
];

export const getCarTypeLabel = (value: string): string => {
  return carTypeOptions.find(opt => opt.value === value)?.label || value;
};
