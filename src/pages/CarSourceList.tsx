import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, CheckCircle, Car, X } from 'lucide-react';
import useCarSourceStore from '@/store/useCarSourceStore';
import type { CarSourceStatus } from '@/types';
import { statusLabels } from '@/types';
import CarSourceCard from '@/components/Card/CarSourceCard';
import TabBar from '@/components/common/TabBar';
import Button from '@/components/common/Button';

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'contacted', label: '已联系' },
  { key: 'pending', label: '待确认' },
  { key: 'confirmed', label: '已成交' },
];

const CarSourceList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { carSources, deleteCarSource, updateCarSourceStatus } = useCarSourceStore();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if ((location.state as any)?.published) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      navigate('/', { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  const filteredSources = activeTab === 'all'
    ? carSources
    : carSources.filter(cs => cs.status === activeTab);

  const getCounts = () => ({
    all: carSources.length,
    contacted: carSources.filter(cs => cs.status === 'contacted').length,
    pending: carSources.filter(cs => cs.status === 'pending').length,
    confirmed: carSources.filter(cs => cs.status === 'confirmed').length,
  });

  const counts = getCounts();

  const handleDelete = (id: string) => {
    if (window.confirm('确定要删除这条车源吗？')) {
      deleteCarSource(id);
    }
  };

  const handleStatusChange = (id: string, status: CarSourceStatus) => {
    updateCarSourceStatus(id, status);
  };

  const tabItems = tabs.map(tab => ({
    ...tab,
    count: counts[tab.key as keyof typeof counts],
  }));

  return (
    <div className="animate-fade-in">
      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
          <div className="bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">车源发布成功！</span>
            <button onClick={() => setShowToast(false)} className="ml-2 hover:opacity-80">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl text-slate-100 mb-2">车源列表</h1>
          <p className="text-slate-400">共 {carSources.length} 条车源记录</p>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate('/publish')}
        >
          <Plus className="w-5 h-5" />
          发布新车源
        </Button>
      </div>

      <div className="bg-mystery-800/30 rounded-2xl border border-mystery-700/50 overflow-hidden mb-6">
        <TabBar
          tabs={tabItems}
          activeKey={activeTab}
          onChange={setActiveTab}
        />
      </div>

      {filteredSources.length > 0 ? (
        <div className="space-y-4">
          {filteredSources.map((carSource, index) => (
            <div key={carSource.id} style={{ animationDelay: `${index * 50}ms` }}>
              <CarSourceCard
                carSource={carSource}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-mystery-800/20 rounded-2xl border border-mystery-700/50">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-mystery-800 flex items-center justify-center">
            <Car className="w-10 h-10 text-mystery-600" />
          </div>
          <h3 className="font-display text-xl text-slate-300 mb-2">
            {activeTab === 'all' ? '暂无车源记录' : `暂无${statusLabels[activeTab as CarSourceStatus]}的车源`}
          </h3>
          <p className="text-slate-500 mb-6">
            {activeTab === 'all' ? '点击右上角按钮发布第一条车源' : '切换其他标签查看'}
          </p>
          {activeTab === 'all' && (
            <Button
              variant="primary"
              onClick={() => navigate('/publish')}
            >
              <Plus className="w-4 h-4" />
              发布车源
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default CarSourceList;
