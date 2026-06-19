import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Copy, FileText } from 'lucide-react';
import useCarSourceStore from '@/store/useCarSourceStore';
import type { CarSource } from '@/types';
import DriverOrderCard from '@/components/Card/DriverOrderCard';
import Button from '@/components/common/Button';
import { generateDriverText } from '@/utils/notice';
import { copyToClipboard } from '@/utils/copy';

const ConfirmPreview = () => {
  const navigate = useNavigate();
  const { currentForm, publishCarSource, resetForm } = useCarSourceStore();
  const [copied, setCopied] = useState(false);
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    if (!currentForm.storeName || !currentForm.scriptName) {
      navigate('/publish');
    }
  }, [currentForm, navigate]);

  const carSourcePreview: CarSource = {
    id: 'preview',
    status: 'contacted',
    createdAt: new Date().toISOString(),
    storeName: currentForm.storeName || '',
    scriptName: currentForm.scriptName || '',
    startTime: currentForm.startTime || '',
    endTime: currentForm.endTime || '',
    playerCount: currentForm.playerCount || 6,
    pickupPoint: currentForm.pickupPoint || '',
    dropoffPoint: currentForm.dropoffPoint || '',
    isRoundTrip: currentForm.isRoundTrip || false,
    acceptedCarTypes: currentForm.acceptedCarTypes || [],
    budgetMin: currentForm.budgetMin || 100,
    budgetMax: currentForm.budgetMax || 500,
  };

  const handleCopy = async () => {
    const text = generateDriverText(carSourcePreview);
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePublish = async () => {
    setPublishing(true);
    setTimeout(() => {
      publishCarSource();
      resetForm();
      navigate('/', { state: { published: true } });
    }, 1000);
  };

  if (!currentForm.storeName) return null;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          onClick={() => navigate('/publish')}
          className="-ml-2"
        >
          <ArrowLeft className="w-5 h-5" />
          返回修改
        </Button>
        <div>
          <h1 className="font-display text-3xl text-slate-100 mb-1">确认信息</h1>
          <p className="text-slate-400">请确认接单卡片信息是否正确</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <DriverOrderCard carSource={carSourcePreview} />
        </div>

        <div className="space-y-6">
          <div className="bg-mystery-800/30 rounded-2xl p-6 border border-mystery-700/50">
            <h3 className="font-display text-lg text-slate-100 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gold-500" />
              司机端文本预览
            </h3>
            <div className="bg-mystery-900/50 rounded-xl p-4 font-mono text-sm text-slate-300 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
              {generateDriverText(carSourcePreview)}
            </div>
            <Button
              variant="secondary"
              fullWidth
              className="mt-4"
              onClick={handleCopy}
            >
              {copied ? (
                <><Check className="w-4 h-4" /> 已复制文本</>
              ) : (
                <><Copy className="w-4 h-4" /> 复制文本</>
              )}
            </Button>
          </div>

          <div className="bg-mystery-800/30 rounded-2xl p-6 border border-mystery-700/50">
            <h3 className="font-display text-lg text-slate-100 mb-4">操作说明</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-gold-500">1.</span>
                确认信息无误后点击"发布车源"
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-500">2.</span>
                发布后自动跳转到车源列表
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-500">3.</span>
                在列表中可一键复制到车队群
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-500">4.</span>
                司机报价后录入报价信息
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handlePublish}
              disabled={publishing}
              className="text-lg"
            >
              {publishing ? (
                <><span className="animate-spin rounded-full w-5 h-5 border-2 border-mystery-950 border-t-transparent mr-2" /> 发布中...</>
              ) : (
                <><Check className="w-5 h-5" /> 确认发布</>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPreview;
