import { useState } from 'react';
import { ChevronRight, Shield, TrendingUp, Heart, Activity, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

interface OnboardingProps {
  onComplete: () => void;
}

const steps = [
  {
    icon: Sparkles,
    title: 'Добро пожаловать в IngoHealthSafe',
    subtitle: 'Умный вклад, который растёт вместе с вашим здоровьем',
    color: '#0043BF',
  },
  {
    icon: Heart,
    title: 'Здоровье = Доходность',
    subtitle: 'Чем лучше ваши показатели здоровья, тем выше процент по вкладу',
    color: '#42D2FF',
  },
  {
    icon: Activity,
    title: 'AI следит за вами',
    subtitle: 'Подключите фитнес-трекер и получайте персональные рекомендации',
    color: '#0043BF',
  },
  {
    icon: Shield,
    title: 'Страховка включена',
    subtitle: 'Расширенное покрытие жизни и здоровья автоматически',
    color: '#42D2FF',
  },
  {
    icon: TrendingUp,
    title: 'Растите вместе с нами',
    subtitle: 'Деньги защищены, а здоровье напрямую влияет на ваш доход',
    color: '#0043BF',
  },
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const step = steps[currentStep];
  const IconComponent = step.icon;

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ background: step.color }}
      />
      <div 
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ background: '#AEFD03' }}
      />

      {/* Progress dots */}
      <div className="flex gap-2 mt-12 z-10">
        {steps.map((_, index) => (
          <div
            key={index}
            className="h-2 rounded-full transition-all duration-300"
            style={{
              width: currentStep === index ? '32px' : '8px',
              background: currentStep >= index ? '#0043BF' : '#E5E7EB',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="flex flex-col items-center justify-center flex-1 z-10 max-w-sm">
        <div 
          className="w-32 h-32 rounded-full flex items-center justify-center mb-8 shadow-lg"
          style={{ background: `${step.color}15` }}
        >
          <IconComponent 
            className="w-16 h-16"
            style={{ color: step.color }}
          />
        </div>

        <h1 
          className="text-center mb-4 px-4"
          style={{ color: step.color }}
        >
          {step.title}
        </h1>

        <p className="text-center text-gray-600 px-6">
          {step.subtitle}
        </p>
      </div>

      {/* Actions */}
      <div className="w-full space-y-4 z-10">
        <Button
          onClick={handleNext}
          className="w-full h-14 text-white"
          style={{ background: '#0043BF' }}
        >
          {currentStep === steps.length - 1 ? 'Начать' : 'Далее'}
          <ChevronRight className="ml-2 w-5 h-5" />
        </Button>

        {currentStep < steps.length - 1 && (
          <Button
            onClick={onComplete}
            variant="ghost"
            className="w-full"
            style={{ color: '#0043BF' }}
          >
            Пропустить
          </Button>
        )}
      </div>
    </div>
  );
}
