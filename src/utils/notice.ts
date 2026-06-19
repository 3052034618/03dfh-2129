import type { CarSource } from '@/types';
import { formatDateTime, isNightTime, isLargeGroup } from './format';
import { getCarTypeLabel } from '@/data/mock';

export const generateDriverText = (carSource: CarSource): string => {
  const isNight = isNightTime(carSource.endTime);
  const isLarge = isLargeGroup(carSource.playerCount);
  
  let text = '🚗 【剧本杀包场用车】\n\n';
  text += `🎭 剧本：${carSource.scriptName}\n`;
  text += `📍 门店：${carSource.storeName}\n`;
  text += `⏰ 开本：${formatDateTime(carSource.startTime)}\n`;
  text += `🌙 散场：${formatDateTime(carSource.endTime)}\n`;
  if (isNight) text += '⚠️ 【夜间散场】\n';
  text += `👥 人数：${carSource.playerCount}人`;
  if (isLarge) text += ' 【多人用车】';
  text += '\n\n';
  text += `📍 上车点：${carSource.pickupPoint}\n`;
  text += `📍 送达点：${carSource.dropoffPoint}\n`;
  if (carSource.isRoundTrip) text += '🔄 需要往返接送\n\n';
  else text += '\n';
  text += `🚙 接受车型：${carSource.acceptedCarTypes.map(t => getCarTypeLabel(t)).join('、')}\n`;
  text += `💰 预算：${carSource.budgetMin}-${carSource.budgetMax}元\n\n`;
  text += '有意向的师傅请直接报价！';
  return text;
};

export const generatePlayerNotice = (carSource: CarSource): string => {
  let text = '📢 【剧本杀集合通知】\n\n';
  text += `🎭 剧本：${carSource.scriptName}\n`;
  text += `📍 门店：${carSource.storeName}\n`;
  text += `⏰ 集合时间：${formatDateTime(carSource.startTime)}\n`;
  text += `📍 集合地点：${carSource.pickupPoint}\n\n`;
  text += '🚗 接送车辆信息：\n';
  if (carSource.driverPlate) text += `   车牌：${carSource.driverPlate}\n`;
  if (carSource.driverRemark) text += `   备注：${carSource.driverRemark}\n`;
  if (carSource.quoteAmount) text += `   费用：${carSource.quoteAmount}元/人（AA）\n\n`;
  text += '⚠️ 请大家准时集合，不要迟到哦！\n';
  text += '有任何问题请随时联系店长~';
  return text;
};
