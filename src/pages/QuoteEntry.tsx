import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, CreditCard, FileText, Check } from 'lucide-react';
import useCarSourceStore from '@/store/useCarSourceStore';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import PlayerNoticeCard from '@/components/Card/PlayerNoticeCard';
import { formatDateTime } from '@/utils/format';
import { generatePlayerNotice } from '@/utils/notice';
import { copyToClipboard } from '@/utils/copy';

const QuoteEntry = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getCarSourceById, updateCarSourceQuote } = useCarSourceStore();

  const carSource = id ? getCarSourceById(id) : undefined;

  const [quoteAmount, setQuoteAmount] = useState(carSource?.quoteAmount?.toString() || '');
  const [driverPlate, setDriverPlate] = useState(carSource?.driverPlate || '');
  const [driverRemark, setDriverRemark] = useState(carSource?.driverRemark || '');
  const [errors, setErrors] = useState<{ quoteAmount?: string }>({});
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!carSource) {
      navigate('/');
    }
  }, [carSource, navigate]);

  const validate = () => {
    const newErrors: { quoteAmount?: string } = {};
    const amount = Number(quoteAmount);
    if (!quoteAmount || isNaN(amount) || amount <= 0) {
      newErrors.quoteAmount = '请输入有效的报价金额';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate() || !carSource) return;

    updateCarSourceQuote(
      carSource.id,
      Number(quoteAmount),
      driverPlate,
      driverRemark
    );

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleCopyNotice = async () => {
    if (!carSource) return;
    const updatedSource = {
      ...carSource,
      quoteAmount: Number(quoteAmount),
      driverPlate,
      driverRemark,
    };
    const text = generatePlayerNotice(updatedSource);
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!carSource) return null;

  const previewSource = {
    ...carSource,
    quoteAmount: Number(quoteAmount) || undefined,
    driverPlate: driverPlate || undefined,
    driverRemark: driverRemark || undefined,
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="-ml-2"
        >
          <ArrowLeft className="w-5 h-5" />
          返回列表
        </Button>
        <div>
          <h1 className="font-display text-3xl text-slate-100 mb-1">录入报价</h1>
          <p className="text-slate-400">{carSource.scriptName} · {formatDateTime(carSource.startTime)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-mystery-800/30 rounded-2xl p-6 border border-mystery-700/50">
            <h3 className="font-display text-xl text-slate-100 mb-6 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-gold-500" />
              司机报价信息
            </h3>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  报价金额（元/人）
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500 font-display text-xl">
                    ¥
                  </span>
                  <Input
                    type="number"
                    value={quoteAmount}
                    onChange={(e) => setQuoteAmount(e.target.value)}
                    placeholder="请输入报价金额"
                    className="pl-10"
                    error={errors.quoteAmount}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  预算范围：¥{carSource.budgetMin} - ¥{carSource.budgetMax}
                </p>
              </div>

              <Input
                label="车牌号（可选）"
                value={driverPlate}
                onChange={(e) => setDriverPlate(e.target.value)}
                placeholder="如：京A·12345"
              />

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  司机备注（可选）
                </label>
                <textarea
                  value={driverRemark}
                  onChange={(e) => setDriverRemark(e.target.value)}
                  placeholder="如：司机姓王，电话138XXXX，白色商务车..."
                  rows={3}
                  className="w-full px-4 py-3 bg-mystery-800 border border-mystery-700 rounded-xl text-slate-100 placeholder-slate-500 font-body transition-all duration-200 focus:outline-none focus:border-gold-500 focus:shadow-gold-glow resize-none"
                />
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <Button
                variant="secondary"
                onClick={() => navigate('/')}
              >
                取消
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={handleSave}
                className="flex-1"
              >
                {saved ? (
                  <><Check className="w-5 h-5" /> 已保存</>
                ) : (
                  <><Save className="w-5 h-5" /> 保存并生成通知</>
                )}
              </Button>
            </div>
          </div>

          <div className="bg-mystery-800/30 rounded-2xl p-6 border border-mystery-700/50">
            <h3 className="font-display text-lg text-slate-100 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gold-500" />
              订单摘要
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">剧本</span>
                <span className="text-slate-200">{carSource.scriptName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">门店</span>
                <span className="text-slate-200">{carSource.storeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">人数</span>
                <span className="text-slate-200">{carSource.playerCount}人</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">开本时间</span>
                <span className="text-slate-200">{formatDateTime(carSource.startTime)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">路线</span>
                <span className="text-slate-200 text-right">
                  {carSource.pickupPoint}<br/>→ {carSource.dropoffPoint}
                  {carSource.isRoundTrip && <><br/>（往返）</>}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg text-slate-100">玩家通知预览</h3>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyNotice}
              disabled={!quoteAmount || Number(quoteAmount) <= 0}
            >
              {copied ? (
                <><Check className="w-4 h-4" /> 已复制</>
              ) : (
                <>复制通知</>
              )}
            </Button>
          </div>
          <PlayerNoticeCard carSource={previewSource} />

          <div className="bg-mystery-800/30 rounded-2xl p-6 border border-mystery-700/50">
            <h4 className="font-medium text-slate-200 mb-3">使用说明</h4>
            <ol className="space-y-2 text-sm text-slate-400 list-decimal list-inside">
              <li>录入司机报价后，系统自动生成玩家集合通知</li>
              <li>点击"复制通知"可直接粘贴到玩家微信群</li>
              <li>保存后订单状态自动更新为"已成交"</li>
              <li>通知中费用会自动显示为"XX元/人（AA）"</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuoteEntry;
