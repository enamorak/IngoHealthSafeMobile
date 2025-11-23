import { useState } from 'react';
import { Calendar, Clock, User, Video, Building2, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { telemedicineAPI } from '../../utils/api';

interface BookAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const specialties = [
  { id: 'therapist', name: 'Терапевт', icon: '🩺' },
  { id: 'cardiologist', name: 'Кардиолог', icon: '❤️' },
  { id: 'neurologist', name: 'Невролог', icon: '🧠' },
  { id: 'ophthalmologist', name: 'Офтальмолог', icon: '👁️' },
  { id: 'sports', name: 'Спортивный врач', icon: '🏃' },
  { id: 'endocrinologist', name: 'Эндокринолог', icon: '💊' },
];

const doctors = [
  { id: 'd1', name: 'Иванова Мария Сергеевна', specialty: 'Терапевт' },
  { id: 'd2', name: 'Петров Дмитрий Иванович', specialty: 'Кардиолог' },
  { id: 'd3', name: 'Смирнова Анна Петровна', specialty: 'Невролог' },
];

const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

export function BookAppointmentModal({ open, onClose, onSuccess }: BookAppointmentModalProps) {
  const [step, setStep] = useState(1);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [appointmentType, setAppointmentType] = useState<'online' | 'clinic'>('online');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleBook = async () => {
    try {
      setLoading(true);
      setError('');
      
      const dateTime = `${selectedDate}T${selectedTime}:00`;
      
      await telemedicineAPI.bookAppointment({
        doctorId: selectedDoctor,
        specialty: selectedSpecialty,
        dateTime,
        type: appointmentType,
      });

      onSuccess();
      onClose();
      resetForm();
    } catch (err: any) {
      setError(err.message || 'Ошибка записи');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setSelectedSpecialty('');
    setSelectedDoctor('');
    setSelectedDate('');
    setSelectedTime('');
    setAppointmentType('online');
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <Dialog open={open} onOpenChange={() => { onClose(); resetForm(); }}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2" style={{ color: '#0043BF' }}>
            <Calendar className="w-5 h-5" />
            Запись к врачу
          </DialogTitle>
          <div className="flex gap-2 mt-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className="flex-1 h-1 rounded-full"
                style={{ background: step >= s ? '#42D2FF' : '#E5E7EB' }}
              />
            ))}
          </div>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          {/* Step 1: Choose Specialty */}
          {step === 1 && (
            <>
              <div>
                <Label>Выберите специальность</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {specialties.map((spec) => (
                    <button
                      key={spec.id}
                      onClick={() => setSelectedSpecialty(spec.name)}
                      className="p-4 rounded-lg border-2 text-left transition-all hover:shadow-md"
                      style={{
                        borderColor: selectedSpecialty === spec.name ? '#42D2FF' : '#E5E7EB',
                        background: selectedSpecialty === spec.name ? '#42D2FF15' : 'white',
                      }}
                    >
                      <div className="text-2xl mb-2">{spec.icon}</div>
                      <p className="text-sm" style={{ color: '#0043BF' }}>{spec.name}</p>
                    </button>
                  ))}
                </div>
              </div>
              <Button
                onClick={() => setStep(2)}
                disabled={!selectedSpecialty}
                className="w-full text-white"
                style={{ background: '#0043BF' }}
              >
                Далее
              </Button>
            </>
          )}

          {/* Step 2: Choose Doctor and Type */}
          {step === 2 && (
            <>
              <div>
                <Label>Выберите врача</Label>
                <div className="space-y-2 mt-2">
                  {doctors.filter(d => d.specialty === selectedSpecialty || selectedSpecialty === 'Терапевт').map((doctor) => (
                    <button
                      key={doctor.id}
                      onClick={() => setSelectedDoctor(doctor.id)}
                      className="w-full p-4 rounded-lg border-2 text-left transition-all hover:shadow-md"
                      style={{
                        borderColor: selectedDoctor === doctor.id ? '#42D2FF' : '#E5E7EB',
                        background: selectedDoctor === doctor.id ? '#42D2FF15' : 'white',
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                          <User className="w-5 h-5" style={{ color: '#42D2FF' }} />
                        </div>
                        <div>
                          <p className="text-sm" style={{ color: '#0043BF' }}>{doctor.name}</p>
                          <p className="text-xs text-gray-500">{doctor.specialty}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label>Тип приёма</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <button
                    onClick={() => setAppointmentType('online')}
                    className="p-4 rounded-lg border-2 transition-all"
                    style={{
                      borderColor: appointmentType === 'online' ? '#42D2FF' : '#E5E7EB',
                      background: appointmentType === 'online' ? '#42D2FF15' : 'white',
                    }}
                  >
                    <Video className="w-6 h-6 mb-2" style={{ color: '#42D2FF' }} />
                    <p className="text-sm" style={{ color: '#0043BF' }}>Онлайн</p>
                  </button>
                  <button
                    onClick={() => setAppointmentType('clinic')}
                    className="p-4 rounded-lg border-2 transition-all"
                    style={{
                      borderColor: appointmentType === 'clinic' ? '#42D2FF' : '#E5E7EB',
                      background: appointmentType === 'clinic' ? '#42D2FF15' : 'white',
                    }}
                  >
                    <Building2 className="w-6 h-6 mb-2" style={{ color: '#42D2FF' }} />
                    <p className="text-sm" style={{ color: '#0043BF' }}>В клинике</p>
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="flex-1"
                >
                  Назад
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  disabled={!selectedDoctor}
                  className="flex-1 text-white"
                  style={{ background: '#0043BF' }}
                >
                  Далее
                </Button>
              </div>
            </>
          )}

          {/* Step 3: Choose Date and Time */}
          {step === 3 && (
            <>
              <div>
                <Label htmlFor="date">Выберите дату</Label>
                <div className="relative mt-2">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={getTomorrowDate()}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                  />
                </div>
              </div>

              {selectedDate && (
                <div>
                  <Label>Выберите время</Label>
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className="p-3 rounded-lg border-2 transition-all"
                        style={{
                          borderColor: selectedTime === time ? '#42D2FF' : '#E5E7EB',
                          background: selectedTime === time ? '#42D2FF15' : 'white',
                          color: '#0043BF',
                        }}
                      >
                        <Clock className="w-4 h-4 mx-auto mb-1" />
                        <p className="text-xs">{time}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(2)}
                  className="flex-1"
                  disabled={loading}
                >
                  Назад
                </Button>
                <Button
                  onClick={handleBook}
                  disabled={!selectedDate || !selectedTime || loading}
                  className="flex-1 text-white"
                  style={{ background: '#0043BF' }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                      Загрузка...
                    </>
                  ) : (
                    'Записаться'
                  )}
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
