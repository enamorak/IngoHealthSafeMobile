import { 
  TrendingUp, 
  ArrowUpRight,
  ArrowDownRight,
  CircleDollarSign,
  Percent,
  PiggyBank,
  CreditCard,
  Plus,
  Minus,
  Calendar,
  Info
} from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useState } from 'react';
import { DepositModal } from './modals/DepositModal';
import { WithdrawModal } from './modals/WithdrawModal';

const balanceData = [
  { month: 'Янв', balance: 450000 },
  { month: 'Фев', balance: 460000 },
  { month: 'Мар', balance: 470000 },
  { month: 'Апр', balance: 475000 },
  { month: 'Май', balance: 485000 },
  { month: 'Июн', balance: 500000 },
];

// Simple area chart component
function SimpleAreaChart({ data, dataKey }: { data: any[], dataKey: string }) {
  const max = Math.max(...data.map(d => d[dataKey]));
  const min = Math.min(...data.map(d => d[dataKey]));
  const range = max - min;
  
  return (
    <div className="relative h-36 mt-4">
      <svg className="w-full h-full" viewBox="0 0 280 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0043BF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0043BF" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Grid lines */}
        {[0, 30, 60, 90, 120].map(y => (
          <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#E5E7EB" strokeWidth="0.5" />
        ))}
        
        {/* Area */}
        <path
          d={`M 0 120 ${data.map((d, i) => {
            const x = (i / (data.length - 1)) * 280;
            const y = 120 - ((d[dataKey] - min) / range) * 100;
            return `L ${x} ${y}`;
          }).join(' ')} L 280 120 Z`}
          fill="url(#areaGradient)"
        />
        
        {/* Line */}
        <path
          d={data.map((d, i) => {
            const x = (i / (data.length - 1)) * 280;
            const y = 120 - ((d[dataKey] - min) / range) * 100;
            return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
          }).join(' ')}
          fill="none"
          stroke="#0043BF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Dots */}
        {data.map((d, i) => {
          const x = (i / (data.length - 1)) * 280;
          const y = 120 - ((d[dataKey] - min) / range) * 100;
          return <circle key={i} cx={x} cy={y} r="4" fill="#0043BF" />;
        })}
      </svg>
      
      {/* Labels */}
      <div className="flex justify-between mt-1 px-1">
        {data.map((d, i) => (
          <span key={i} className="text-xs text-gray-500">{d.month}</span>
        ))}
      </div>
    </div>
  );
}

export function FinanceScreen() {
  const balance = 500000;
  const baseRate = 7.0;
  const healthBonus = 1.5;
  const totalRate = baseRate + healthBonus;
  const monthlyIncome = 3541;

  const [isDepositModalOpen, setDepositModalOpen] = useState(false);
  const [isWithdrawModalOpen, setWithdrawModalOpen] = useState(false);

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="p-6 pb-4" style={{ background: 'linear-gradient(180deg, #0043BF 0%, #0043BF 100%)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white">Финансы</h2>
          <Button variant="ghost" size="icon" className="text-white">
            <Info className="w-5 h-5" />
          </Button>
        </div>

        {/* Main Balance Card */}
        <Card className="p-6 bg-white shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gray-500 text-sm mb-1 flex items-center gap-1">
                <PiggyBank className="w-4 h-4" />
                Баланс вклада
              </p>
              <div className="flex items-baseline gap-2">
                <h1 style={{ color: '#0043BF' }}>{balance.toLocaleString('ru-RU')} ₽</h1>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1 text-[#AEFD03]">
                  <ArrowUpRight className="w-4 h-4" />
                  <span className="text-sm">+12.5% за 6 месяцев</span>
                </div>
              </div>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#0043BF15' }}>
              <TrendingUp className="w-6 h-6" style={{ color: '#0043BF' }} />
            </div>
          </div>

          <SimpleAreaChart data={balanceData} dataKey="balance" />
        </Card>
      </div>

      <div className="px-6 py-4 space-y-4">
        {/* Interest Rate Card */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Процентная ставка</h3>
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Percent className="w-6 h-6" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Текущая ставка</p>
                  <h2 style={{ color: '#0043BF' }}>{totalRate}%</h2>
                </div>
              </div>
              <Badge style={{ background: '#AEFD03', color: '#0043BF' }}>
                Максимум
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Базовая ставка</span>
                <span className="text-sm" style={{ color: '#0043BF' }}>{baseRate}%</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg" style={{ background: '#AEFD0320' }}>
                <span className="text-sm text-gray-600">Бонус за здоровье</span>
                <span className="text-sm flex items-center gap-1" style={{ color: '#0043BF' }}>
                  <ArrowUpRight className="w-4 h-4 text-[#AEFD03]" />
                  +{healthBonus}%
                </span>
              </div>
              <div className="h-px bg-gray-200" />
              <div className="flex items-center justify-between">
                <span style={{ color: '#0043BF' }}>Итоговая ставка</span>
                <span style={{ color: '#0043BF' }}>{totalRate}% годовых</span>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-lg" style={{ background: '#42D2FF15' }}>
              <p className="text-sm" style={{ color: '#0043BF' }}>
                💡 Улучшите Health Score до 90, чтобы получить +2.0% к ставке!
              </p>
            </div>
          </Card>
        </div>

        {/* Monthly Income */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Прогноз дохода</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <CircleDollarSign className="w-5 h-5" style={{ color: '#42D2FF' }} />
                <p className="text-sm text-gray-500">В месяц</p>
              </div>
              <p className="text-2xl mb-1" style={{ color: '#0043BF' }}>
                +{monthlyIncome.toLocaleString('ru-RU')} ₽
              </p>
              <p className="text-xs text-gray-500">~{((monthlyIncome / balance) * 100).toFixed(2)}% от баланса</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5" style={{ color: '#42D2FF' }} />
                <p className="text-sm text-gray-500">В год</p>
              </div>
              <p className="text-2xl mb-1" style={{ color: '#0043BF' }}>
                +{(monthlyIncome * 12).toLocaleString('ru-RU')} ₽
              </p>
              <p className="text-xs text-gray-500">С учётом текущей ставки</p>
            </Card>
          </div>
        </div>

        {/* Actions */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Операции</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              className="h-auto py-6 flex-col gap-2"
              style={{ background: '#0043BF', color: 'white' }}
              onClick={() => setDepositModalOpen(true)}
            >
              <Plus className="w-6 h-6" />
              Пополнить
            </Button>
            <Button 
              variant="outline"
              className="h-auto py-6 flex-col gap-2"
              style={{ borderColor: '#0043BF', color: '#0043BF' }}
              onClick={() => setWithdrawModalOpen(true)}
            >
              <Minus className="w-6 h-6" />
              Вывести
            </Button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>История операций</h3>
          <Card className="divide-y">
            {[
              { 
                type: 'income', 
                title: 'Начисление процентов', 
                date: '5 ноября 2025', 
                amount: '+1,150 ₽',
                icon: ArrowUpRight 
              },
              { 
                type: 'deposit', 
                title: 'Пополнение вклада', 
                date: '1 ноября 2025', 
                amount: '+50,000 ₽',
                icon: Plus 
              },
              { 
                type: 'income', 
                title: 'Начисление процентов', 
                date: '5 октября 2025', 
                amount: '+1,120 ₽',
                icon: ArrowUpRight 
              },
              { 
                type: 'bonus', 
                title: 'Бонус за здоровье', 
                date: '1 октября 2025', 
                amount: '+500 ₽',
                icon: TrendingUp 
              },
              { 
                type: 'deposit', 
                title: 'Пополнение вклада', 
                date: '15 сентября 2025', 
                amount: '+100,000 ₽',
                icon: Plus 
              },
            ].map((transaction, index) => (
              <div key={index} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ 
                      background: transaction.type === 'income' || transaction.type === 'bonus' 
                        ? '#AEFD0320' 
                        : '#42D2FF15' 
                    }}
                  >
                    <transaction.icon 
                      className="w-5 h-5" 
                      style={{ 
                        color: transaction.type === 'income' || transaction.type === 'bonus' 
                          ? '#AEFD03' 
                          : '#42D2FF' 
                      }} 
                    />
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: '#0043BF' }}>{transaction.title}</p>
                    <p className="text-xs text-gray-500">{transaction.date}</p>
                  </div>
                </div>
                <p style={{ color: '#AEFD03' }}>{transaction.amount}</p>
              </div>
            ))}
          </Card>
        </div>

        {/* Card Link */}
        <Card className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
              <CreditCard className="w-6 h-6" style={{ color: '#42D2FF' }} />
            </div>
            <div>
              <p style={{ color: '#0043BF' }}>Привязанная карта</p>
              <p className="text-sm text-gray-500">•••• 4521</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" style={{ color: '#0043BF' }}>
            Изменить
          </Button>
        </Card>
      </div>

      {/* Deposit Modal */}
      <DepositModal open={isDepositModalOpen} onClose={() => setDepositModalOpen(false)} onSuccess={() => {}} />

      {/* Withdraw Modal */}
      <WithdrawModal open={isWithdrawModalOpen} onClose={() => setWithdrawModalOpen(false)} onSuccess={() => {}} currentBalance={balance} />
    </div>
  );
}