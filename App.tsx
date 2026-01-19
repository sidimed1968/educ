
import React, { useState, useEffect } from 'react';
import TeacherDashboard from './components/TeacherDashboard';
import StudentInterface from './components/StudentInterface';

export type Language = 'fr' | 'ar';

export const translations = {
  fr: {
    title: "EduPoll Live",
    subtitle: "Choisissez votre interface",
    teacher: "Professeur",
    student: "Élève",
    teacherDesc: "Gérer les questions et voir les résultats",
    studentDesc: "Répondre aux questions en direct",
    selectRole: "Choisissez votre interface",
    back: "Retour",
    switchLang: "العربية",
    simulationHint: "Utilisez deux fenêtres pour simuler l'interaction."
  },
  ar: {
    title: "إيدو بول لايف",
    subtitle: "اختر واجهتك",
    teacher: "معلم",
    student: "طالب",
    teacherDesc: "إدارة الأسئلة وعرض النتائج",
    studentDesc: "الإجابة على الأسئلة مباشرة",
    selectRole: "اختر واجهتك",
    back: "رجوع",
    switchLang: "Français",
    simulationHint: "استخدم نافذتين لمحاكاة التفاعل."
  }
};

const App: React.FC = () => {
  const [role, setRole] = useState<'SELECT' | 'TEACHER' | 'STUDENT'>('SELECT');
  const [lang, setLang] = useState<Language>('fr');

  useEffect(() => {
    const handleHash = () => {
      if (!window.location.hash) setRole('SELECT');
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const toggleLang = () => setLang(prev => prev === 'fr' ? 'ar' : 'fr');

  const t = translations[lang];
  const isRtl = lang === 'ar';

  return (
    <div className={`min-h-screen ${isRtl ? 'font-arabic' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Language Toggle */}
      <button 
        onClick={toggleLang}
        className="fixed top-4 right-4 z-50 bg-white shadow-lg border-2 border-[#1E3A8A] text-[#1E3A8A] font-bold py-2 px-4 rounded-full hover:bg-[#1E3A8A] hover:text-white transition-all"
      >
        {t.switchLang}
      </button>

      {role !== 'SELECT' && (
        <button 
          onClick={() => { setRole('SELECT'); window.location.hash = ''; }}
          className={`fixed top-4 ${isRtl ? 'right-auto left-4' : 'left-4'} z-50 bg-white/80 backdrop-blur p-2 rounded-full shadow-md hover:bg-white transition-colors`}
          title={t.back}
        >
          <i className={`fas ${isRtl ? 'fa-arrow-right' : 'fa-arrow-left'} text-[#1E3A8A]`}></i>
        </button>
      )}

      {role === 'SELECT' ? (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FDF5E6]">
          <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center border-t-8 border-[#1E3A8A]">
            <div className="mb-6">
              <i className="fas fa-graduation-cap text-6xl text-[#1E3A8A] mb-4"></i>
              <h1 className="text-4xl font-bold text-[#1E3A8A]">{t.title}</h1>
              <p className="text-gray-600 mt-2 text-lg">{t.subtitle}</p>
            </div>
            
            <div className="space-y-4">
              <button 
                onClick={() => { setRole('TEACHER'); window.location.hash = 'teacher'; }}
                className="w-full bg-[#1E3A8A] hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-2xl transition-all transform hover:scale-105 flex items-center justify-between shadow-lg"
              >
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <div className="text-lg">{t.teacher}</div>
                  <div className="text-sm opacity-80 font-normal">{t.teacherDesc}</div>
                </div>
                <i className="fas fa-chalkboard-teacher text-2xl"></i>
              </button>

              <button 
                onClick={() => { setRole('STUDENT'); window.location.hash = 'student'; }}
                className="w-full bg-[#10B981] hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-2xl transition-all transform hover:scale-105 flex items-center justify-between shadow-lg"
              >
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <div className="text-lg">{t.student}</div>
                  <div className="text-sm opacity-80 font-normal">{t.studentDesc}</div>
                </div>
                <i className="fas fa-user-graduate text-2xl"></i>
              </button>
            </div>

            <p className="mt-8 text-xs text-gray-400">
              {t.simulationHint}
            </p>
          </div>
        </div>
      ) : (
        role === 'TEACHER' ? <TeacherDashboard lang={lang} /> : <StudentInterface lang={lang} />
      )}
    </div>
  );
};

export default App;
