import { 
  Video,
  Calendar,
  Clock,
  FileText,
  Award,
  Stethoscope,
  Heart,
  Activity,
  Brain,
  Eye,
  Pill,
  User,
  MessageSquare,
  Phone,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useState } from 'react';
import { BookAppointmentModal } from './modals/BookAppointmentModal';
import { CertificateModal } from './modals/CertificateModal';

export function TelemedicineScreen() {
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);
  const healthScore = 87;

  const handleModalSuccess = () => {
    // Reload data or show success message
    console.log('Operation successful');
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="p-6 pb-4" style={{ background: 'linear-gradient(180deg, #0043BF 0%, #0043BF 100%)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white">Телемедицина</h2>
          <Button variant="ghost" size="icon" className="text-white">
            <MessageSquare className="w-5 h-5" />
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Card 
            className="p-4 bg-white shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
            onClick={() => setBookModalOpen(true)}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                <Video className="w-6 h-6" style={{ color: '#42D2FF' }} />
              </div>
              <div>
                <p className="text-sm" style={{ color: '#0043BF' }}>Консультация</p>
                <p className="text-xs text-gray-500">Онлайн с врачом</p>
              </div>
            </div>
          </Card>

          <Card 
            className="p-4 bg-white shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
            onClick={() => setCertificateModalOpen(true)}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                <Award className="w-6 h-6" style={{ color: '#42D2FF' }} />
              </div>
              <div>
                <p className="text-sm" style={{ color: '#0043BF' }}>Справка для забега</p>
                <p className="text-xs text-gray-500">Спорт-допуск</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="px-6 py-4 space-y-4">
        {/* Upcoming Appointments */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 style={{ color: '#0043BF' }}>Ближайшие записи</h3>
            <Button variant="ghost" size="sm" style={{ color: '#42D2FF' }}>
              Все
            </Button>
          </div>

          <Card className="p-4 mb-3" style={{ borderLeft: '4px solid #42D2FF' }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Stethoscope className="w-6 h-6" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p style={{ color: '#0043BF' }}>Терапевт</p>
                  <p className="text-sm text-gray-600">Иванова Мария Сергеевна</p>
                  <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>12 ноября</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>14:30</span>
                    </div>
                  </div>
                </div>
              </div>
              <Badge style={{ background: '#AEFD03', color: '#0043BF' }}>
                Онлайн
              </Badge>
            </div>
            <Button className="w-full" style={{ background: '#0043BF', color: 'white' }}>
              <Video className="w-4 h-4 mr-2" />
              Подключиться
            </Button>
          </Card>

          <Card className="p-4" style={{ borderLeft: '4px solid #42D2FF' }}>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                  <Heart className="w-6 h-6" style={{ color: '#42D2FF' }} />
                </div>
                <div>
                  <p style={{ color: '#0043BF' }}>Кардиолог</p>
                  <p className="text-sm text-gray-600">Петров Дмитрий Иванович</p>
                  <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>15 ноября</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>10:00</span>
                    </div>
                  </div>
                </div>
              </div>
              <Badge variant="outline" style={{ borderColor: '#0043BF', color: '#0043BF' }}>
                Клиника
              </Badge>
            </div>
          </Card>
        </div>

        {/* Specialties */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Записаться к специалисту</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Stethoscope, name: 'Терапевт', color: '#42D2FF' },
              { icon: Heart, name: 'Кардиолог', color: '#42D2FF' },
              { icon: Brain, name: 'Невролог', color: '#42D2FF' },
              { icon: Eye, name: 'Офтальмолог', color: '#42D2FF' },
              { icon: Activity, name: 'Спортивный врач', color: '#42D2FF' },
              { icon: Pill, name: 'Эндокринолог', color: '#42D2FF' },
            ].map((specialty, index) => (
              <Card 
                key={index}
                className="p-4 flex flex-col items-center text-center gap-2 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: `${specialty.color}15` }}>
                  <specialty.icon className="w-6 h-6" style={{ color: specialty.color }} />
                </div>
                <p className="text-sm" style={{ color: '#0043BF' }}>{specialty.name}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Sports Certificate */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Справка для забега</h3>
          <Card className="p-5" style={{ background: 'linear-gradient(135deg, #0043BF 0%, #42D2FF 100%)' }}>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <Award className="w-7 h-7 text-white" />
              </div>
              <div className="text-white">
                <p className="mb-1">Получите справку онлайн</p>
                <p className="text-sm text-white/80">
                  Медицинский допуск для участия в спортивных мероприятиях за 24 часа
                </p>
              </div>
            </div>
            <Button className="w-full bg-white text-[#0043BF] hover:bg-white/90">
              <Plus className="w-4 h-4 mr-2" />
              Заказать справку
            </Button>
          </Card>
        </div>

        {/* Medical Records */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Медицинские документы</h3>
          <Card className="divide-y">
            {[
              {
                icon: FileText,
                title: 'Результаты анализов',
                date: '5 ноября 2025',
                type: 'PDF',
              },
              {
                icon: FileText,
                title: 'Консультация терапевта',
                date: '1 ноября 2025',
                type: 'PDF',
              },
              {
                icon: Award,
                title: 'Справка для марафона',
                date: '28 октября 2025',
                type: 'PDF',
              },
              {
                icon: FileText,
                title: 'Заключение кардиолога',
                date: '15 октября 2025',
                type: 'PDF',
              },
            ].map((document, index) => (
              <div key={index} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                    <document.icon className="w-5 h-5" style={{ color: '#42D2FF' }} />
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: '#0043BF' }}>{document.title}</p>
                    <p className="text-xs text-gray-500">{document.date} • {document.type}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </Card>
        </div>

        {/* Doctors */}
        <div>
          <h3 className="mb-3" style={{ color: '#0043BF' }}>Ваши врачи</h3>
          <Card className="divide-y">
            {[
              {
                name: 'Иванова Мария Сергеевна',
                specialty: 'Терапевт',
                experience: '15 лет опыта',
                rating: 4.9,
              },
              {
                name: 'Петров Дмитрий Иванович',
                specialty: 'Кардиолог',
                experience: '20 лет опыта',
                rating: 4.8,
              },
            ].map((doctor, index) => (
              <div key={index} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#42D2FF15' }}>
                    <User className="w-6 h-6" style={{ color: '#42D2FF' }} />
                  </div>
                  <div>
                    <p style={{ color: '#0043BF' }}>{doctor.name}</p>
                    <p className="text-sm text-gray-600">{doctor.specialty}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-gray-500">{doctor.experience}</p>
                      <span className="text-xs" style={{ color: '#AEFD03' }}>★ {doctor.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" style={{ color: '#42D2FF' }}>
                    <MessageSquare className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" style={{ color: '#42D2FF' }}>
                    <Phone className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* Modals */}
      <BookAppointmentModal
        open={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        onSuccess={handleModalSuccess}
      />
      <CertificateModal
        open={certificateModalOpen}
        onClose={() => setCertificateModalOpen(false)}
        onSuccess={handleModalSuccess}
        healthScore={healthScore}
      />
    </div>
  );
}