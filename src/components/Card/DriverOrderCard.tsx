import { MapPin, Clock, Users, Wallet, Car, ArrowRight, Moon } from 'lucide-react';
import type { CarSource } from '@/types';
import { formatDateTime, isNightTime, isLargeGroup } from '@/utils/format';
import { getCarTypeLabel } from '@/data/mock';
import Tag from '../common/Tag';

interface DriverOrderCardProps {
  carSource: CarSource;
}

const DriverOrderCard = ({ carSource }: DriverOrderCardProps) => {
  const isNight = isNightTime(carSource.endTime);
  const isLarge = isLargeGroup(carSource.playerCount);

  return (
    <div className="bg-gradient-to-br from-mystery-800 to-mystery-900 rounded-2xl shadow-card border border-mystery-700 overflow-hidden animate-slide-up">
      <div className="bg-gradient-to-r from-gold-500/10 to-gold-600/10 px-6 py-4 border-b border-gold-500/20">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h2 className="font-display text-2xl text-gold-400 flex items-center gap-2">
            <span>🚗</span>
            剧本杀包场用车
          </h2>
          <div className="flex items-center gap-2">
            {isNight && (
              <Tag variant="red" className="animate-pulse-gold">
                <Moon className="w-3 h-3 mr-1" />
                夜间散场
              </Tag>
            )}
            {isLarge && (
              <Tag variant="gold">
                <Users className="w-3 h-3 mr-1" />
                多人用车
              </Tag>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-mystery-800/50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
              <span className="text-lg">🎭</span>
              剧本
            </div>
            <p className="text-xl font-display text-slate-100">{carSource.scriptName}</p>
          </div>
          <div className="bg-mystery-800/50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
              <MapPin className="w-4 h-4 text-gold-500" />
              门店
            </div>
            <p className="text-xl font-display text-slate-100">{carSource.storeName}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-mystery-800/50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
              <Clock className="w-4 h-4 text-gold-500" />
              开本时间
            </div>
            <p className="text-xl font-display text-slate-100">{formatDateTime(carSource.startTime)}</p>
          </div>
          <div className={`rounded-xl p-4 ${isNight ? 'bg-crimson-500/10 border border-crimson-500/30' : 'bg-mystery-800/50'}`}>
            <div className={`flex items-center gap-2 text-sm mb-2 ${isNight ? 'text-crimson-400' : 'text-slate-400'}`}>
              <Moon className={`w-4 h-4 ${isNight ? 'text-crimson-500' : 'text-gold-500'}`} />
              预计散场
            </div>
            <p className={`text-xl font-display ${isNight ? 'text-crimson-400' : 'text-slate-100'}`}>
              {formatDateTime(carSource.endTime)}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 py-4">
          <div className="text-center">
            <p className="text-4xl font-display text-gold-400">{carSource.playerCount}</p>
            <p className="text-sm text-slate-500">人</p>
          </div>
          <div className="w-px h-12 bg-mystery-700" />
          <div className="text-center">
            <p className="text-4xl font-display text-gold-400">¥{carSource.budgetMax}</p>
            <p className="text-sm text-slate-500">预算上限</p>
          </div>
          {carSource.isRoundTrip && (
            <>
              <div className="w-px h-12 bg-mystery-700" />
              <div className="text-center">
                <p className="text-2xl font-display text-slate-300">🔄</p>
                <p className="text-sm text-slate-500">往返</p>
              </div>
            </>
          )}
        </div>

        <div className="bg-mystery-800/50 rounded-xl p-4">
          <div className="flex items-center gap-3 text-slate-300">
            <MapPin className="w-5 h-5 text-green-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-slate-500">上车点</p>
              <p className="font-medium">{carSource.pickupPoint}</p>
            </div>
          </div>
          <div className="flex items-center justify-center py-2">
            <ArrowRight className="w-5 h-5 text-gold-500" />
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <MapPin className="w-5 h-5 text-crimson-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-slate-500">送达点</p>
              <p className="font-medium">{carSource.dropoffPoint}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Car className="w-4 h-4 text-gold-500" />
            接受车型：
          </div>
          {carSource.acceptedCarTypes.map(type => (
            <Tag key={type} variant="default" size="sm">
              {getCarTypeLabel(type)}
            </Tag>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-2">
          <Wallet className="w-5 h-5 text-gold-500" />
          <span className="text-slate-400">预算：</span>
          <span className="font-display text-xl text-gold-400">
            ¥{carSource.budgetMin} - ¥{carSource.budgetMax}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DriverOrderCard;
