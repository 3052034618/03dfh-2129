import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import type { CarSource } from '@/types';
import { generatePlayerNotice } from '@/utils/notice';
import { copyToClipboard } from '@/utils/copy';
import Button from '../common/Button';

interface PlayerNoticeCardProps {
  carSource: CarSource;
}

const PlayerNoticeCard = ({ carSource }: PlayerNoticeCardProps) => {
  const [copied, setCopied] = useState(false);
  const noticeText = generatePlayerNotice(carSource);

  const handleCopy = async () => {
    const success = await copyToClipboard(noticeText);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl shadow-lg overflow-hidden animate-slide-up">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl text-white flex items-center gap-2">
            📢 玩家集合通知
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="text-white hover:bg-white/20"
          >
            {copied ? (
              <><Check className="w-4 h-4 mr-1" /> 已复制</>
            ) : (
              <><Copy className="w-4 h-4 mr-1" /> 复制通知</>
            )}
          </Button>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-white rounded-xl p-5 shadow-inner border border-slate-200">
          <div className="font-mono text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
            {noticeText}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span>复制后可直接粘贴到玩家微信群</span>
        </div>
      </div>
    </div>
  );
};

export default PlayerNoticeCard;
