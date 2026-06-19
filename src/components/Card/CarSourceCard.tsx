import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Users, Copy, Edit2, Trash2, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CarSource, CarSourceStatus } from '@/types';
import { statusLabels, statusColors } from '@/types';
import { formatDate, formatTime, isNightTime, isLargeGroup } from '@/utils/format';
import { copyToClipboard } from '@/utils/copy';
import { generateDriverText } from '@/utils/notice';
import Button from '../common/Button';
import Tag from '../common/Tag';
import { useState } from 'react';

interface CarSourceCardProps {
  carSource: CarSource;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: CarSourceStatus) => void;
}

const CarSourceCard = ({ carSource, onDelete, onStatusChange }: CarSourceCardProps) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const isNight = isNightTime(carSource.endTime);
  const isLarge = isLargeGroup(carSource.playerCount);

  const handleCopy = async () => {
    const text = generateDriverText(carSource);
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleQuote = () => {
    navigate(`/quote/${carSource.id}`);
  };

  return (
    <div className="bg-mystery-800/50 backdrop-blur-sm rounded-2xl border border-mystery-700 overflow-hidden transition-all duration-300 hover:border-mystery-600 hover:shadow-card animate-fade-in">
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h3 className="font-display text-lg text-slate-100 truncate">
                {carSource.scriptName}
              </h3>
              <Tag variant={statusColors[carSource.status].replace('bg-', '') as any} size="sm">
                {statusLabels[carSource.status]}
              </Tag>
            </div>
            <p className="text-sm text-slate-400 mb-2">{carSource.storeName}</p>
            <div className="flex items-center gap-3 flex-wrap">
              {isNight && (
                <Tag variant="red" size="sm">夜间</Tag>
              )}
              {isLarge && (
                <Tag variant="gold" size="sm">{carSource.playerCount}人</Tag>
              )}
              {carSource.isRoundTrip && (
                <Tag variant="default" size="sm">往返</Tag>
              )}
              {carSource.quoteAmount && (
                <Tag variant="green" size="sm">
                  ¥{carSource.quoteAmount}
                </Tag>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-gold-500" />
            <span>{formatDate(carSource.startTime)}</span>
            <span className="text-slate-500">·</span>
            <span>{formatTime(carSource.startTime)} - {formatTime(carSource.endTime)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4 text-gold-500" />
            <span>{carSource.playerCount}人</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
          <MapPin className="w-4 h-4 text-green-500 flex-shrink-0" />
          <span className="truncate">{carSource.pickupPoint}</span>
          <span className="text-gold-500">→</span>
          <MapPin className="w-4 h-4 text-crimson-500 flex-shrink-0" />
          <span className="truncate">{carSource.dropoffPoint}</span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-mystery-700">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-sm">预算</span>
            <span className="font-display text-gold-400">
              ¥{carSource.budgetMin}-{carSource.budgetMax}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {carSource.status !== 'confirmed' && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onStatusChange(carSource.id, 'pending')}
                className={cn(
                  carSource.status === 'pending' && 'ring-2 ring-gold-500'
                )}
              >
                <CheckCircle className="w-4 h-4" />
                待确认
              </Button>
            )}
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopy}
              className={copied && 'ring-2 ring-green-500'}
            >
              <Copy className="w-4 h-4" />
              {copied ? '已复制' : '复制'}
            </Button>
            {carSource.status !== 'confirmed' && (
              <Button
                variant="primary"
                size="sm"
                onClick={handleQuote}
              >
                <Edit2 className="w-4 h-4" />
                录报价
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(carSource.id)}
              className="text-crimson-500 hover:text-crimson-400 hover:bg-crimson-500/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarSourceCard;
