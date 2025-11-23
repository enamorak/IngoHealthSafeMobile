import { 
  Heart, 
  Activity, 
  TrendingUp,
  Footprints,
  Flame,
  Moon,
  Droplets,
  Wind,
  Target,
  Calendar,
  ChevronRight,
  Smartphone,
  Watch
} from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

const healthScoreData = [
  { day: 'Пн', score: 82 },
  { day: 'Вт', score: 85 },
  { day: 'Ср', score: 84 },
  { day: 'Чт', score: 86 },
  { day: 'Пт', score: 88 },
  { day: 'Сб', score: 87 },
  { day: 'Вс', score: 87 },
];

const stepsData = [
  { day: 'Пн', steps: 8234 },
  { day: 'Вт', steps: 9521 },
  { day: 'Ср', steps: 7842 },
  { day: 'Чт', steps: 10234 },
  { day: 'Пт', steps: 9876 },
  { day: 'Сб', steps: 11234 },
  { day: 'Вс', steps: 8542 },
];

// Simple chart component
function SimpleLineChart({ data, dataKey }: { data: any[], dataKey: string }) {
  const max = Math.max(...data.map(d => d[dataKey]));
  const min = Math.min(...data.map(d => d[dataKey]));
  const range = max - min;
  
  return (
    <div className="relative h-28 mt-2">
      <svg className="w-full h-full" viewBox="0 0 280 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0043BF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0043BF" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map(y => (
          <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#E5E7EB" strokeWidth="0.5" />
        ))}
        
        {/* Area */}
        <path
          d={`M 0 100 ${data.map((d, i) => {
            const x = (i / (data.length - 1)) * 280;
            const y = 100 - ((d[dataKey] - min) / range) * 80;
            return `L ${x} ${y}`;
          }).join(' ')} L 280 100 Z`}
          fill="url(#lineGradient)"
        />
        
        {/* Line */}
        <path
          d={data.map((d, i) => {
            const x = (i / (data.length - 1)) * 280;
            const y = 100 - ((d[dataKey] - min) / range) * 80;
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
          const y = 100 - ((d[dataKey] - min) / range) * 80;
          return <circle key={i} cx={x} cy={y} r="4" fill="#0043BF" />;
        })}
      </svg>
      
      {/* Labels */}
      <div className="flex justify-between mt-1 px-1">
        {data.map((d, i) => (
          <span key={i} className="text-xs text-gray-500">{d.day}</span>
        ))}
      </div>
    </div>
  );
}

function SimpleBarChart({ data, dataKey }: { data: any[], dataKey: string }) {
  const max = Math.max(...data.map(d => d[dataKey]));
  
  return (
    <div className="relative h-24">
      <div className="flex items-end justify-between gap-1 h-20">
        {data.map((d, i) => {
          const height = (d[dataKey] / max) * 100;
          return (
            <div key={i} className="flex flex-col items-center flex-1">
              <div 
                className="w-full rounded-t transition-all"
                style={{ 
                  height: `${height}%`,
                  background: '#42D2FF'
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-between mt-1">
        {data.map((d, i) => (
          <span key={i} className="text-xs text-gray-500 flex-1 text-center">{d.day}</span>
        ))}
      </div>
    </div>
  );
}

export function HealthMetrics() {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="p-6 pb-4" style={{ background: 'linear-gradient(180deg, #0043BF 0%, #0043BF 100%)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white">Показатели здоровья</h2>
          <Button variant="ghost" size="icon" className="text-white">
            <Calendar className="w-5 h-5" />
          </Button>
        </div>

        {/* Main Health Score */}
        <Card className="p-6 bg-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-500 text-sm mb-1 flex items-center gap-1">
                <Heart className="w-4 h-4" style={{ color: '#42D2FF' }} />
                Health Score
              </p>
              <div className="flex items-baseline gap-2">
                <h1 style={{ color: '#0043BF' }}>87/100</h1>
                <Badge style={{ background: '#AEFD03', color: '#0043BF' }}>
                  +3 за неделю
                </Badge>
              </div>
            </div>
            <div className="w-20 h-20 rounded-full flex items-center justify-center relative" style={{ background: '#0043BF15' }}>
              <div className="absolute inset-0 rounded-full" style={{
                background: `conic-gradient(#42D2FF 312deg, #E5E7EB 312deg)`
              }} />
              <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
                <TrendingUp className="w-8 h-8" style={{ color: '#0043BF' }} />
              </div>
            </div>
          </div>

          <SimpleLineChart data={healthScoreData} dataKey="score" />
        </Card>
      </div>

      <div className="px-6 py-4 space-y-4">
        {/* Connected Devices */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Подключенные устройства</h3>
          <div className="space-y-2">
            <Card className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Smartphone className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p style={{ color: '#0043BF' }}>Apple Health</p>
                  <p className="text-xs text-gray-500">Синхронизировано 5 мин назад</p>
                </div>
              </div>
              <Badge variant="outline" style={{ borderColor: '#AEFD03', color: '#0043BF' }}>
                Активно
              </Badge>
            </Card>

            <Card className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Watch className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p style={{ color: '#0043BF' }}>Apple Watch Series 8</p>
                  <p className="text-xs text-gray-500">Синхронизировано 5 мин назад</p>
                </div>
              </div>
              <Badge variant="outline" style={{ borderColor: '#AEFD03', color: '#0043BF' }}>
                Активно
              </Badge>
            </Card>
          </div>
        </div>

        {/* Detailed Metrics */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Детальная статистика</h3>
          
          {/* Steps Chart */}
          <Card className="p-5 mb-3">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Footprints className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Шаги</p>
                  <p style={{ color: '#0043BF' }}>8,542 сегодня</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
            <SimpleLineChart data={stepsData} dataKey="steps" />
          </Card>

          {/* Other Metrics Grid */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Heart className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <p className="text-sm text-gray-500">ЧСС</p>
              </div>
              <p className="text-2xl mb-1" style={{ color: '#0043BF' }}>68</p>
              <p className="text-xs text-gray-500">Средний: 72 уд/мин</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Flame className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <p className="text-sm text-gray-500">Калории</p>
              </div>
              <p className="text-2xl mb-1" style={{ color: '#0043BF' }}>421</p>
              <p className="text-xs text-gray-500">Цель: 600 ккал</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Moon className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <p className="text-sm text-gray-500">Сон</p>
              </div>
              <p className="text-2xl mb-1" style={{ color: '#0043BF' }}>7ч 32м</p>
              <p className="text-xs text-gray-500">Качество: 86%</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Activity className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <p className="text-sm text-gray-500">Активность</p>
              </div>
              <p className="text-2xl mb-1" style={{ color: '#0043BF' }}>45 мин</p>
              <p className="text-xs text-gray-500">Цель: 60 мин</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Droplets className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <p className="text-sm text-gray-500">Гидратация</p>
              </div>
              <p className="text-2xl mb-1" style={{ color: '#0043BF' }}>1.5 л</p>
              <p className="text-xs text-gray-500">Цель: 2.0 л</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Wind className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <p className="text-sm text-gray-500">Дыхание</p>
              </div>
              <p className="text-2xl mb-1" style={{ color: '#0043BF' }}>14</p>
              <p className="text-xs text-gray-500">Средний: 16 вд/мин</p>
            </Card>
          </div>
        </div>

        {/* Goals */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Цели на неделю</h3>
          <Card className="p-5">
            <div className="space-y-4">
              {[
                { icon: Target, text: '70,000 шагов', progress: 85, current: '59,500', color: '#42D2FF' },
                { icon: Flame, text: '4,200 калорий', progress: 70, current: '2,940', color: '#42D2FF' },
                { icon: Activity, text: '420 мин активности', progress: 75, current: '315', color: '#42D2FF' },
              ].map((goal, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <goal.icon className="w-5 h-5" style={{ color: goal.color }} />
                      <p className="text-sm" style={{ color: '#0043BF' }}>{goal.text}</p>
                    </div>
                    <p className="text-sm" style={{ color: goal.color }}>{goal.progress}%</p>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{ width: `${goal.progress}%`, background: goal.color }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{goal.current} из {goal.text.split(' ')[0]}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}