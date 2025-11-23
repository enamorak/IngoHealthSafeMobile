import { useState, useEffect } from 'react';
import { Onboarding } from './components/Onboarding';
import { AuthScreen } from './components/AuthScreen';
import { Dashboard } from './components/Dashboard';
import { HealthMetrics } from './components/HealthMetrics';
import { FinanceScreen } from './components/FinanceScreen';
import { InsuranceScreen } from './components/InsuranceScreen';
import { TelemedicineScreen } from './components/TelemedicineScreen';
import { BottomNav } from './components/BottomNav';
import { authAPI } from './utils/api';

type Screen = 'auth' | 'onboarding' | 'dashboard' | 'health' | 'finance' | 'insurance' | 'telemedicine';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('auth');
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user has active session
    const checkSession = async () => {
      try {
        const session = await authAPI.getSession();
        if (session) {
          setAuthenticated(true);
          setCurrentScreen('onboarding');
        }
      } catch (error) {
        console.error('Session check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const handleAuthenticated = () => {
    setAuthenticated(true);
    setCurrentScreen('onboarding');
  };

  const handleOnboardingComplete = () => {
    setOnboardingComplete(true);
    setCurrentScreen('dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse" style={{ background: '#0043BF15' }}>
            <div className="w-8 h-8 rounded-full" style={{ background: '#0043BF' }} />
          </div>
          <p style={{ color: '#0043BF' }}>Загрузка...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return <AuthScreen onAuthenticated={handleAuthenticated} />;
  }

  if (!onboardingComplete) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto min-h-screen flex flex-col pb-20">
        {currentScreen === 'dashboard' && <Dashboard />}
        {currentScreen === 'health' && <HealthMetrics />}
        {currentScreen === 'finance' && <FinanceScreen />}
        {currentScreen === 'insurance' && <InsuranceScreen />}
        {currentScreen === 'telemedicine' && <TelemedicineScreen />}
        
        <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      </div>
    </div>
  );
}