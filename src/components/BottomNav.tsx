import { Home, Activity, CircleDollarSign, Shield, Stethoscope } from 'lucide-react';

type Screen = 'dashboard' | 'health' | 'finance' | 'insurance' | 'telemedicine';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const navItems: Array<{ id: Screen; icon: typeof Home; label: string }> = [
    { id: 'dashboard', icon: Home, label: 'Главная' },
    { id: 'health', icon: Activity, label: 'Здоровье' },
    { id: 'finance', icon: CircleDollarSign, label: 'Финансы' },
    { id: 'insurance', icon: Shield, label: 'Страховка' },
    { id: 'telemedicine', icon: Stethoscope, label: 'Врачи' },
  ];

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 px-2 py-2"
      style={{ boxShadow: '0 -2px 10px rgba(0, 67, 191, 0.05)' }}
    >
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all min-w-[60px]"
              style={{
                background: isActive ? '#0043BF15' : 'transparent',
              }}
            >
              <Icon
                className="w-6 h-6"
                style={{
                  color: isActive ? '#0043BF' : '#9CA3AF',
                }}
              />
              <span
                className="text-xs"
                style={{
                  color: isActive ? '#0043BF' : '#9CA3AF',
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
