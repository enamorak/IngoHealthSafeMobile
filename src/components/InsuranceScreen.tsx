import { 
  Shield, 
  Heart,
  Activity,
  AlertCircle,
  CheckCircle2,
  FileText,
  Phone,
  ArrowUpRight,
  Ambulance,
  Stethoscope,
  Pill,
  HeartPulse,
  Info
} from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

export function InsuranceScreen() {
  const coverageAmount = 2500000;
  const healthScore = 87;
  const maxCoverage = 3000000;
  const coveragePercent = (coverageAmount / maxCoverage) * 100;

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="p-6 pb-4" style={{ background: 'linear-gradient(180deg, #0043BF 0%, #0043BF 100%)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white">Страхование</h2>
          <Button variant="ghost" size="icon" className="text-white">
            <Info className="w-5 h-5" />
          </Button>
        </div>

        {/* Main Coverage Card */}
        <Card className="p-6 bg-white shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-gray-500 text-sm mb-1 flex items-center gap-1">
                <Shield className="w-4 h-4" />
                Страховое покрытие
              </p>
              <div className="flex items-baseline gap-2">
                <h1 style={{ color: '#0043BF' }}>{(coverageAmount / 1000000).toFixed(1)}М ₽</h1>
                <Badge style={{ background: '#AEFD03', color: '#0043BF' }}>
                  Активен
                </Badge>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full flex items-center justify-center relative" style={{ background: '#0043BF15' }}>
              <div className="absolute inset-0 rounded-full" style={{
                background: `conic-gradient(#42D2FF ${coveragePercent * 3.6}deg, #E5E7EB ${coveragePercent * 3.6}deg)`
              }} />
              <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
                <Shield className="w-7 h-7" style={{ color: '#0043BF' }} />
              </div>
            </div>
          </div>

          <Progress value={coveragePercent} className="h-2 mb-3" />
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Текущее покрытие</span>
            <span style={{ color: '#0043BF' }}>{coveragePercent.toFixed(0)}% от максимума</span>
          </div>

          <div className="mt-4 p-3 rounded-lg flex items-center gap-2" style={{ background: '#42D2FF15' }}>
            <ArrowUpRight className="w-4 h-4 flex-shrink-0" style={{ color: '#42D2FF' }} />
            <p className="text-sm" style={{ color: '#0043BF' }}>
              Улучшите Health Score до 90+ для покрытия 3М ₽
            </p>
          </div>
        </Card>
      </div>

      <div className="px-6 py-4 space-y-4">
        {/* Health Impact */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Влияние здоровья</h3>
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Heart className="w-6 h-6" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Health Score</p>
                  <p style={{ color: '#0043BF' }}>{healthScore}/100</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Базовое покрытие</span>
                  <span className="text-sm" style={{ color: '#0043BF' }}>1.5М ₽</span>
                </div>
                <Progress value={50} className="h-1.5" />
              </div>

              <div className="p-3 rounded-lg" style={{ background: '#AEFD0320' }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Бонус за здоровье</span>
                  <span className="text-sm flex items-center gap-1" style={{ color: '#0043BF' }}>
                    <ArrowUpRight className="w-4 h-4 text-[#AEFD03]" />
                    +1.0М ₽
                  </span>
                </div>
                <Progress value={83} className="h-1.5" />
              </div>

              <div className="h-px bg-gray-200" />

              <div className="flex items-center justify-between">
                <span style={{ color: '#0043BF' }}>Итоговое покрытие</span>
                <span style={{ color: '#0043BF' }}>{(coverageAmount / 1000000).toFixed(1)}М ₽</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Coverage Details */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Что покрывает страховка</h3>
          <Card className="divide-y">
            {[
              {
                icon: HeartPulse,
                title: 'Критические заболевания',
                description: 'Онкология, инфаркт, инсульт',
                covered: true,
                limit: '2.5М ₽'
              },
              {
                icon: Ambulance,
                title: 'Экстренная госпитализация',
                description: '24/7 скорая помощь и лечение',
                covered: true,
                limit: '500К ₽'
              },
              {
                icon: Stethoscope,
                title: 'Плановые операции',
                description: 'Хирургические вмешательства',
                covered: true,
                limit: '1М ₽'
              },
              {
                icon: Pill,
                title: 'Медикаменты',
                description: 'Лекарства по рецепту врача',
                covered: true,
                limit: '200К ₽'
              },
              {
                icon: Activity,
                title: 'Реабилитация',
                description: 'Восстановление после лечения',
                covered: true,
                limit: '300К ₽'
              },
            ].map((item, index) => (
              <div key={index} className="p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#42D2FF15' }}>
                  <item.icon className="w-5 h-5" style={{ color: '#42D2FF' }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-sm" style={{ color: '#0043BF' }}>{item.title}</p>
                    {item.covered && <CheckCircle2 className="w-5 h-5 flex-shrink-0 ml-2" style={{ color: '#AEFD03' }} />}
                  </div>
                  <p className="text-xs text-gray-500 mb-1">{item.description}</p>
                  <p className="text-xs" style={{ color: '#42D2FF' }}>Лимит: {item.limit}</p>
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Active Policies */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Активные полисы</h3>
          <div className="space-y-3">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                    <Shield className="w-5 h-5" style={{ color: '#42D2FF' }} />
                  </div>
                  <div>
                    <p style={{ color: '#0043BF' }}>Основной полис</p>
                    <p className="text-xs text-gray-500">№ 7845-2156-9874</p>
                  </div>
                </div>
                <Badge style={{ background: '#AEFD03', color: '#0043BF' }}>
                  Активен
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Действует до</span>
                <span style={{ color: '#0043BF' }}>9 ноября 2026</span>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                    <Activity className="w-5 h-5" style={{ color: '#42D2FF' }} />
                  </div>
                  <div>
                    <p style={{ color: '#0043BF' }}>Спортивная страховка</p>
                    <p className="text-xs text-gray-500">№ 7845-2156-9875</p>
                  </div>
                </div>
                <Badge style={{ background: '#AEFD03', color: '#0043BF' }}>
                  Активен
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Действует до</span>
                <span style={{ color: '#0043BF' }}>9 ноября 2026</span>
              </div>
            </Card>
          </div>
        </div>

        {/* Emergency Actions */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Экстренные действия</h3>
          <div className="space-y-3">
            <Button 
              className="w-full h-auto py-4 justify-start gap-3"
              style={{ background: '#DC2626', color: 'white' }}
            >
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p>Экстренная помощь</p>
                <p className="text-sm opacity-90">Вызов скорой 24/7</p>
              </div>
            </Button>

            <Button 
              variant="outline"
              className="w-full h-auto py-4 justify-start gap-3"
              style={{ borderColor: '#0043BF', color: '#0043BF' }}
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                <FileText className="w-5 h-5" style={{ color: '#42D2FF' }} />
              </div>
              <div className="text-left">
                <p>Оформить страховой случай</p>
                <p className="text-sm text-gray-500">Подать заявку на выплату</p>
              </div>
            </Button>
          </div>
        </div>

        {/* Info Card */}
        <Card className="p-4" style={{ background: '#42D2FF15', borderColor: '#42D2FF' }}>
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: '#0043BF' }} />
            <div>
              <p className="text-sm mb-1" style={{ color: '#0043BF' }}>Важная информация</p>
              <p className="text-xs text-gray-600">
                Ваше страховое покрытие автоматически увеличивается при улучшении показателей здоровья. 
                Продолжайте следить за здоровьем для максимальной защиты.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
