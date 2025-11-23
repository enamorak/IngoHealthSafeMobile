import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Heart, 
  Shield, 
  Activity, 
  Footprints,
  Moon,
  Flame,
  Clock,
  CircleDollarSign,
  Percent,
  ArrowUpRight,
  Zap,
  RefreshCw,
  Plus,
  Minus,
  Info
} from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { healthAPI, financeAPI, insuranceAPI } from '../utils/api';
import { initializeDemoData } from '../utils/demoData';
import { DepositModal } from './modals/DepositModal';
import { WithdrawModal } from './modals/WithdrawModal';
import { HealthSyncModal } from './modals/HealthSyncModal';

export function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [balance, setBalance] = useState(500000); // Default value for instant display
  const [interestRate, setInterestRate] = useState(8.5);
  const [healthScore, setHealthScore] = useState(87);
  const [insuranceCoverage, setInsuranceCoverage] = useState(2500000);
  const [healthMetrics, setHealthMetrics] = useState({
    steps: 8542,
    calories: 421,
    sleep: 452,
    activeMinutes: 45,
  });
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  
  // Modal states
  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [healthSyncModalOpen, setHealthSyncModalOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (!balance || balance === 500000) {
        setLoading(true);
      }
      
      // Initialize demo data if needed (runs in background)
      initializeDemoData();

      // Load all data in parallel
      const [financeData, healthData, insuranceData] = await Promise.all([
        financeAPI.getBalance().catch(() => null),
        healthAPI.getMetrics().catch(() => null),
        insuranceAPI.getCoverage().catch(() => null),
      ]);

      if (financeData?.balance) {
        setBalance(financeData.balance.balance || 500000);
        setInterestRate(financeData.balance.totalRate || 8.5);
      }

      if (healthData?.health) {
        setHealthScore(healthData.health.healthScore || 87);
        setHealthMetrics({
          steps: healthData.health.steps || 8542,
          calories: healthData.health.calories || 421,
          sleep: healthData.health.sleep || 452,
          activeMinutes: healthData.health.activeMinutes || 45,
        });
      }

      if (insuranceData?.insurance) {
        setInsuranceCoverage(insuranceData.insurance.coverage || 2500000);
      }

      // Load recent activities (transactions)
      const transactions = await financeAPI.getTransactions().catch(() => null);
      if (transactions?.transactions) {
        setRecentActivities(transactions.transactions.slice(0, 4));
      }

    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSync = async () => {
    try {
      setSyncing(true);
      await loadData();
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setSyncing(false);
    }
  };

  const handleModalSuccess = () => {
    loadData();
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse" style={{ background: '#0043BF15' }}>
            <Activity className="w-8 h-8" style={{ color: '#0043BF' }} />
          </div>
          <p style={{ color: '#0043BF' }}>Загрузка данных...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="p-6 pb-4" style={{ background: 'linear-gradient(180deg, #0043BF 0%, #0043BF 100%)' }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-white/80 text-sm">Добро пожаловать</p>
            <h2 className="text-white">Александр Петров</h2>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-white"
            onClick={handleSync}
            disabled={syncing}
          >
            <RefreshCw className={`w-6 h-6 ${syncing ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        {/* Balance Card */}
        <Card className="p-5 bg-white shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gray-500 text-sm mb-1 flex items-center gap-1">
                <CircleDollarSign className="w-4 h-4" />
                Текущий баланс
              </p>
              <div className="flex items-baseline gap-2">
                <h1 style={{ color: '#0043BF' }}>{balance.toLocaleString('ru-RU')} ₽</h1>
                <div className="flex items-center gap-1 text-[#AEFD03]">
                  <ArrowUpRight className="w-4 h-4" />
                  <span className="text-sm">+12.5%</span>
                </div>
              </div>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#0043BF15' }}>
              <TrendingUp className="w-6 h-6" style={{ color: '#0043BF' }} />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2 flex-1">
              <Percent className="w-5 h-5" style={{ color: '#42D2FF' }} />
              <div>
                <p className="text-xs text-gray-500">Ставка</p>
                <p className="text-sm" style={{ color: '#0043BF' }}>{interestRate.toFixed(1)}% годовых</p>
              </div>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div className="flex items-center gap-2 flex-1">
              <Shield className="w-5 h-5" style={{ color: '#42D2FF' }} />
              <div>
                <p className="text-xs text-gray-500">Покрытие</p>
                <p className="text-sm" style={{ color: '#0043BF' }}>{(insuranceCoverage / 1000000).toFixed(1)}М ₽</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6 py-4 space-y-4">
        {/* Health Score Card */}
        <Card className="p-5 border-2" style={{ borderColor: '#42D2FF' }}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <p className="text-gray-500 text-sm mb-1 flex items-center gap-1">
                <Heart className="w-4 h-4" style={{ color: '#42D2FF' }} />
                Health Score
              </p>
              <div className="flex items-baseline gap-2">
                <h2 style={{ color: '#0043BF' }}>{healthScore}/100</h2>
                <Badge style={{ background: '#AEFD03', color: '#0043BF' }}>
                  {healthScore >= 80 ? 'Отлично' : healthScore >= 60 ? 'Хорошо' : 'Норма'}
                </Badge>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full flex items-center justify-center relative" style={{ background: '#0043BF15' }}>
              <div className="absolute inset-0 rounded-full" style={{
                background: `conic-gradient(#42D2FF ${healthScore * 3.6}deg, #E5E7EB ${healthScore * 3.6}deg)`
              }} />
              <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
                <Activity className="w-6 h-6" style={{ color: '#0043BF' }} />
              </div>
            </div>
          </div>
          <Progress value={healthScore} className="h-2" />
          <p className="text-xs text-gray-500 mt-2">
            {healthScore >= 80 
              ? 'Продолжайте в том же духе! Ваш показатель даёт +1.5% к ставке'
              : 'Улучшите показатели для повышения ставки'}
          </p>
        </Card>

        {/* Today's Activity */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 style={{ color: '#0043BF' }}>Сегодняшняя активность</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setHealthSyncModalOpen(true)}
              style={{ color: '#42D2FF' }}
            >
              <Activity className="w-4 h-4 mr-1" />
              Синхронизация
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Footprints className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Шаги</p>
                  <p style={{ color: '#0043BF' }}>{healthMetrics.steps.toLocaleString()}</p>
                </div>
              </div>
              <Progress value={Math.min((healthMetrics.steps / 10000) * 100, 100)} className="h-1.5" />
              <p className="text-xs text-gray-500 mt-1">Цель: 10,000</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Flame className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Калории</p>
                  <p style={{ color: '#0043BF' }}>{healthMetrics.calories}</p>
                </div>
              </div>
              <Progress value={Math.min((healthMetrics.calories / 600) * 100, 100)} className="h-1.5" />
              <p className="text-xs text-gray-500 mt-1">Цель: 600</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Moon className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Сон</p>
                  <p style={{ color: '#0043BF' }}>
                    {Math.floor(healthMetrics.sleep / 60)}ч {healthMetrics.sleep % 60}м
                  </p>
                </div>
              </div>
              <Progress value={Math.min((healthMetrics.sleep / 480) * 100, 100)} className="h-1.5" />
              <p className="text-xs text-gray-500 mt-1">Цель: 8ч</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Clock className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Активность</p>
                  <p style={{ color: '#0043BF' }}>{healthMetrics.activeMinutes} мин</p>
                </div>
              </div>
              <Progress value={Math.min((healthMetrics.activeMinutes / 60) * 100, 100)} className="h-1.5" />
              <p className="text-xs text-gray-500 mt-1">Цель: 60 мин</p>
            </Card>
          </div>
        </div>

        {/* Recent Activities */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Последние события</h3>
          <Card className="divide-y">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity, index) => {
                const getIcon = () => {
                  if (activity.type === 'interest') return Heart;
                  if (activity.type === 'deposit') return TrendingUp;
                  if (activity.type === 'withdrawal') return ArrowUpRight;
                  return Activity;
                };
                const Icon = getIcon();
                const color = activity.type === 'interest' ? '#AEFD03' : '#42D2FF';

                return (
                  <div key={index} className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${color}15` }}>
                      <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm" style={{ color: '#0043BF' }}>{activity.description}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.date).toLocaleDateString('ru-RU')}
                      </p>
                    </div>
                    <p style={{ color: activity.amount >= 0 ? '#AEFD03' : '#DC2626' }}>
                      {activity.amount >= 0 ? '+' : ''}{activity.amount.toLocaleString('ru-RU')} ₽
                    </p>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center">
                <Activity className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm text-gray-500">Пока нет активности</p>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Modals */}
      <DepositModal
        open={depositModalOpen}
        onClose={() => setDepositModalOpen(false)}
        onSuccess={handleModalSuccess}
      />
      <WithdrawModal
        open={withdrawModalOpen}
        onClose={() => setWithdrawModalOpen(false)}
        onSuccess={handleModalSuccess}
        currentBalance={balance}
      />
      <HealthSyncModal
        open={healthSyncModalOpen}
        onClose={() => setHealthSyncModalOpen(false)}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
}