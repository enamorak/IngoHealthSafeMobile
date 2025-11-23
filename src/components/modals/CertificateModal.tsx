import { useState } from 'react';
import { Award, Calendar, Loader2, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { telemedicineAPI } from '../../utils/api';

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  healthScore: number;
}

export function CertificateModal({ open, onClose, onSuccess, healthScore }: CertificateModalProps) {
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleRequest = async () => {
    if (!eventName || !eventDate) {
      setError('Заполните все поля');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await telemedicineAPI.requestCertificate({ eventName, eventDate });
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        resetForm();
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Ошибка запроса справки');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEventName('');
    setEventDate('');
    setError('');
    setSuccess(false);
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  if (success) {
    return (
      <Dialog open={open} onOpenChange={() => { onClose(); resetForm(); }}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: '#AEFD0320' }}>
              <CheckCircle2 className="w-10 h-10" style={{ color: '#AEFD03' }} />
            </div>
            <h3 className="mb-2" style={{ color: '#0043BF' }}>Справка готова!</h3>
            <p className="text-gray-600 mb-6">
              Медицинская справка для участия в {eventName} успешно оформлена
            </p>
            <Button
              onClick={() => { onClose(); resetForm(); }}
              className="w-full text-white"
              style={{ background: '#0043BF' }}
            >
              Отлично
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={() => { onClose(); resetForm(); }}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2" style={{ color: '#0043BF' }}>
            <Award className="w-5 h-5" />
            Справка для забега
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          <div className="p-4 rounded-lg" style={{ background: '#0043BF15' }}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Ваш Health Score</p>
              <p className="text-2xl" style={{ color: '#0043BF' }}>{healthScore}/100</p>
            </div>
            {healthScore >= 60 ? (
              <div className="flex items-center gap-2 text-sm" style={{ color: '#AEFD03' }}>
                <CheckCircle2 className="w-4 h-4" />
                <span>Допуск к спортивным мероприятиям возможен</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-yellow-600">
                <Award className="w-4 h-4" />
                <span>Требуется консультация с врачом</span>
              </div>
            )}
          </div>

          {healthScore >= 60 ? (
            <>
              <div>
                <Label htmlFor="eventName">Название мероприятия</Label>
                <Input
                  id="eventName"
                  placeholder="Например: Московский марафон"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="eventDate">Дата мероприятия</Label>
                <div className="relative mt-2">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="eventDate"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    min={getTomorrowDate()}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="p-4 rounded-lg" style={{ background: '#42D2FF15' }}>
                <p className="text-sm" style={{ color: '#0043BF' }}>
                  📄 Справка будет действительна в течение 90 дней с момента оформления
                </p>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => { onClose(); resetForm(); }}
                  className="flex-1"
                  disabled={loading}
                >
                  Отмена
                </Button>
                <Button
                  onClick={handleRequest}
                  disabled={!eventName || !eventDate || loading}
                  className="flex-1 text-white"
                  style={{ background: '#0043BF' }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                      Загрузка...
                    </>
                  ) : (
                    <>
                      <Award className="mr-2 w-4 h-4" />
                      Оформить
                    </>
                  )}
                </Button>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Ваш Health Score ниже минимально необходимого для автоматического оформления справки. 
                Запишитесь на консультацию к спортивному врачу для получения допуска.
              </p>
              <Button
                onClick={() => { onClose(); resetForm(); }}
                className="w-full text-white"
                style={{ background: '#0043BF' }}
              >
                Записаться к врачу
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
