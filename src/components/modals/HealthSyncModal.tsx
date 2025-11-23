import { useState } from 'react';
import { Activity, Smartphone, Watch, CheckCircle2, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { healthAPI } from '../../utils/api';
import { generateRandomHealthMetrics } from '../../utils/demoData';

interface HealthSyncModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function HealthSyncModal({ open, onClose, onSuccess }: HealthSyncModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [metrics, setMetrics] = useState({
    steps: 8542,
    calories: 421,
    sleep: 452,
    activeMinutes: 45,
    heartRate: 68,
  });

  const handleSync = async () => {
    try {
      setLoading(true);
      
      // Simulate sync delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      await healthAPI.syncMetrics(metrics);
      setSuccess(true);
      
      setTimeout(() => {
        onSuccess();
        onClose();
        setSuccess(false);
      }, 1500);
    } catch (error) {
      console.error('Health sync error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRandomData = () => {
    setMetrics(generateRandomHealthMetrics());
  };

  if (success) {
    return (
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: '#AEFD0320' }}>
              <CheckCircle2 className="w-10 h-10" style={{ color: '#AEFD03' }} />
            </div>
            <h3 className="mb-2" style={{ color: '#0043BF' }}>Синхронизация завершена!</h3>
            <p className="text-gray-600">
              Данные о здоровье успешно обновлены
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2" style={{ color: '#0043BF' }}>
            <Activity className="w-5 h-5" />
            Синхронизация данных
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          <div className="p-4 rounded-lg" style={{ background: '#42D2FF15' }}>
            <div className="flex items-center gap-3 mb-3">
              <Smartphone className="w-6 h-6" style={{ color: '#42D2FF' }} />
              <div>
                <p className="text-sm" style={{ color: '#0043BF' }}>Apple Health</p>
                <p className="text-xs text-gray-500">Последняя синхронизация: 5 мин назад</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Watch className="w-6 h-6" style={{ color: '#42D2FF' }} />
              <div>
                <p className="text-sm" style={{ color: '#0043BF' }}>Apple Watch Series 8</p>
                <p className="text-xs text-gray-500">Подключено</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <Label htmlFor="steps">Шаги</Label>
              <Input
                id="steps"
                type="number"
                value={metrics.steps}
                onChange={(e) => setMetrics({ ...metrics, steps: parseInt(e.target.value) || 0 })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="calories">Калории</Label>
              <Input
                id="calories"
                type="number"
                value={metrics.calories}
                onChange={(e) => setMetrics({ ...metrics, calories: parseInt(e.target.value) || 0 })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="sleep">Сон (минуты)</Label>
              <Input
                id="sleep"
                type="number"
                value={metrics.sleep}
                onChange={(e) => setMetrics({ ...metrics, sleep: parseInt(e.target.value) || 0 })}
                className="mt-1"
              />
              <p className="text-xs text-gray-500 mt-1">
                {Math.floor(metrics.sleep / 60)}ч {metrics.sleep % 60}м
              </p>
            </div>

            <div>
              <Label htmlFor="activeMinutes">Активные минуты</Label>
              <Input
                id="activeMinutes"
                type="number"
                value={metrics.activeMinutes}
                onChange={(e) => setMetrics({ ...metrics, activeMinutes: parseInt(e.target.value) || 0 })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="heartRate">ЧСС (уд/мин)</Label>
              <Input
                id="heartRate"
                type="number"
                value={metrics.heartRate}
                onChange={(e) => setMetrics({ ...metrics, heartRate: parseInt(e.target.value) || 0 })}
                className="mt-1"
              />
            </div>
          </div>

          <Button
            variant="outline"
            onClick={handleRandomData}
            className="w-full"
            style={{ borderColor: '#42D2FF', color: '#0043BF' }}
          >
            Сгенерировать случайные данные
          </Button>

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={loading}
            >
              Отмена
            </Button>
            <Button
              onClick={handleSync}
              disabled={loading}
              className="flex-1 text-white"
              style={{ background: '#0043BF' }}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  Синхронизация...
                </>
              ) : (
                <>
                  <Activity className="mr-2 w-4 h-4" />
                  Синхронизировать
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
