import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, RefreshCw } from 'lucide-react';
import useCarSourceStore from '@/store/useCarSourceStore';
import type { CarType, CarSourceForm } from '@/types';
import StoreSelector from '@/components/Form/StoreSelector';
import ScriptSelector from '@/components/Form/ScriptSelector';
import DateTimePicker from '@/components/Form/DateTimePicker';
import Stepper from '@/components/Form/Stepper';
import CarTypeSelector from '@/components/Form/CarTypeSelector';
import BudgetSlider from '@/components/Form/BudgetSlider';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import Tag from '@/components/common/Tag';

interface FormErrors {
  storeName?: string;
  scriptName?: string;
  startTime?: string;
  endTime?: string;
  pickupPoint?: string;
  dropoffPoint?: string;
  acceptedCarTypes?: string;
}

const PublishForm = () => {
  const navigate = useNavigate();
  const { currentForm, setFormField } = useCarSourceStore();
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!currentForm.storeName) {
      newErrors.storeName = '请选择门店';
    }
    if (!currentForm.scriptName) {
      newErrors.scriptName = '请选择剧本';
    }
    if (!currentForm.startTime) {
      newErrors.startTime = '请选择开本时间';
    }
    if (!currentForm.endTime) {
      newErrors.endTime = '请选择预计散场时间';
    }
    if (currentForm.startTime && currentForm.endTime &&
        new Date(currentForm.startTime) >= new Date(currentForm.endTime)) {
      newErrors.endTime = '散场时间必须晚于开本时间';
    }
    if (!currentForm.pickupPoint?.trim()) {
      newErrors.pickupPoint = '请填写上车点';
    }
    if (!currentForm.dropoffPoint?.trim()) {
      newErrors.dropoffPoint = '请填写送达点';
    }
    if (!currentForm.acceptedCarTypes || currentForm.acceptedCarTypes.length === 0) {
      newErrors.acceptedCarTypes = '请至少选择一种车型';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      navigate('/confirm');
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-slate-100 mb-2">发布车源</h1>
        <p className="text-slate-400">填写用车需求，快速找到合适的司机</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-mystery-800/30 rounded-2xl p-6 border border-mystery-700/50">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center text-gold-400 font-display">1</span>
            <h2 className="font-display text-xl text-slate-100">基础信息</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StoreSelector
              value={currentForm.storeName || ''}
              onChange={(v) => setFormField('storeName', v)}
              error={errors.storeName}
            />
            <ScriptSelector
              value={currentForm.scriptName || ''}
              onChange={(v) => setFormField('scriptName', v)}
              error={errors.scriptName}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <DateTimePicker
              label="开本时间"
              value={currentForm.startTime || ''}
              onChange={(v) => setFormField('startTime', v)}
              error={errors.startTime}
            />
            <DateTimePicker
              label="预计散场时间"
              value={currentForm.endTime || ''}
              onChange={(v) => setFormField('endTime', v)}
              min={currentForm.startTime}
              error={errors.endTime}
            />
          </div>

          <div className="mt-6">
            <Stepper
              value={currentForm.playerCount || 6}
              onChange={(v) => setFormField('playerCount', v)}
              min={4}
              max={25}
            />
          </div>
        </div>

        <div className="bg-mystery-800/30 rounded-2xl p-6 border border-mystery-700/50">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center text-gold-400 font-display">2</span>
            <h2 className="font-display text-xl text-slate-100">路线信息</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-green-500" />
                <label className="text-sm font-medium text-slate-300">上车点</label>
              </div>
              <Input
                value={currentForm.pickupPoint || ''}
                onChange={(e) => setFormField('pickupPoint', e.target.value)}
                placeholder="请输入上车地点，如：XX小区北门"
                error={errors.pickupPoint}
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-crimson-500" />
                <label className="text-sm font-medium text-slate-300">送达点</label>
              </div>
              <Input
                value={currentForm.dropoffPoint || ''}
                onChange={(e) => setFormField('dropoffPoint', e.target.value)}
                placeholder="请输入送达地点，如：XX地铁站"
                error={errors.dropoffPoint}
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between p-4 bg-mystery-800/50 rounded-xl border border-mystery-700">
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-gold-500" />
              <div>
                <p className="text-slate-200 font-medium">需要往返接送</p>
                <p className="text-sm text-slate-500">散场后需要接回上车点</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFormField('isRoundTrip', !currentForm.isRoundTrip)}
              className={`relative w-14 h-8 rounded-full transition-colors duration-200 ${
                currentForm.isRoundTrip ? 'bg-gold-500' : 'bg-mystery-700'
              }`}
            >
              <span
                className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-transform duration-200 ${
                  currentForm.isRoundTrip ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {currentForm.isRoundTrip && (
            <div className="mt-4">
              <Tag variant="gold" size="sm">
                🔄 已选择往返接送
              </Tag>
            </div>
          )}
        </div>

        <div className="bg-mystery-800/30 rounded-2xl p-6 border border-mystery-700/50">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center text-gold-400 font-display">3</span>
            <h2 className="font-display text-xl text-slate-100">车型与预算</h2>
          </div>

          <CarTypeSelector
            value={currentForm.acceptedCarTypes || []}
            onChange={(v) => setFormField('acceptedCarTypes', v as CarType[])}
            error={errors.acceptedCarTypes}
          />

          <div className="mt-8">
            <BudgetSlider
              minValue={currentForm.budgetMin || 100}
              maxValue={currentForm.budgetMax || 500}
              onChange={(min, max) => {
                setFormField('budgetMin', min);
                setFormField('budgetMax', max);
              }}
              min={50}
              max={3000}
              step={50}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate(-1)}
          >
            取消
          </Button>
          <Button type="submit" size="lg">
            预览接单卡片
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PublishForm;
