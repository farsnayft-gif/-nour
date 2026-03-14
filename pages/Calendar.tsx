
import React, { useState, useEffect } from 'react';
import { Language } from '../types';

const ISLAMIC_EVENTS = [
  { day: 1, month: 1, name_ar: 'رأس السنة الهجرية', name_en: 'Islamic New Year' },
  { day: 10, month: 1, name_ar: 'يوم عاشوراء', name_en: 'Ashura' },
  { day: 12, month: 3, name_ar: 'المولد النبوي الشريف', name_en: 'Prophet\'s Birthday' },
  { day: 27, month: 7, name_ar: 'الإسراء والمعراج', name_en: 'Isra and Mi\'raj' },
  { day: 1, month: 9, name_ar: 'بداية شهر رمضان', name_en: 'Start of Ramadan' },
  { day: 1, month: 10, name_ar: 'عيد الفطر المبارك', name_en: 'Eid al-Fitr' },
  { day: 10, month: 12, name_ar: 'عيد الأضحى المبارك', name_en: 'Eid al-Adha' },
];

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

const Calendar: React.FC<{ lang: Language }> = ({ lang }) => {
  const [currentDate] = useState(new Date());
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('noor_tasks');
    return saved ? JSON.parse(saved) : [
      { id: '1', text: lang === Language.AR ? 'قراءة سورة الكهف' : 'Read Surah Al-Kahf', completed: false },
      { id: '2', text: lang === Language.AR ? 'أذكار الصباح' : 'Morning Adhkar', completed: true }
    ];
  });
  const [newTaskText, setNewTaskText] = useState('');

  useEffect(() => {
    localStorage.setItem('noor_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTaskText.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      text: newTaskText,
      completed: false
    };
    setTasks([newTask, ...tasks]);
    setNewTaskText('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const getHijriInfo = (date: Date) => {
    const formatter = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-uma-nu-latn', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
    const parts = formatter.formatToParts(date);
    return {
      day: parseInt(parts.find(p => p.type === 'day')?.value || '1'),
      month: parseInt(parts.find(p => p.type === 'month')?.value || '1'),
      year: parseInt(parts.find(p => p.type === 'year')?.value || '1446'),
      monthName: new Intl.DateTimeFormat(lang === Language.AR ? 'ar-SA-u-ca-islamic-uma' : 'en-US-u-ca-islamic-uma', { month: 'long' }).format(date)
    };
  };

  const hj = getHijriInfo(currentDate);

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500 pb-12">
      <header className="mb-2">
        <h2 className="text-2xl font-bold font-arabic">{lang === Language.AR ? 'التقويم والمهام' : 'Calendar & Tasks'}</h2>
      </header>

      {/* Hero Section */}
      <section className="bg-emerald-600 text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
        <div className="relative z-10 text-center">
           <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-2 opacity-80">{hj.monthName}</h3>
           <div className="text-7xl font-bold mb-2">{hj.day}</div>
           <div className="text-xl font-medium">{hj.year} هـ</div>
        </div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
      </section>

      {/* Tasks Section */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold font-arabic flex items-center gap-2">
          <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
          {lang === Language.AR ? 'مهام الطاعات اليومية' : 'Daily Spiritual Tasks'}
        </h3>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              placeholder={lang === Language.AR ? 'أضف مهمة جديدة...' : 'Add a new task...'}
              className="flex-1 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
            />
            <button 
              onClick={addTask}
              className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/20 active:scale-90 transition-transform"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </button>
          </div>

          <div className="space-y-2">
            {tasks.length === 0 ? (
              <p className="text-center py-4 text-slate-400 text-xs">{lang === Language.AR ? 'لا توجد مهام حالياً' : 'No tasks for now'}</p>
            ) : (
              tasks.map(task => (
                <div key={task.id} className="group flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-2xl transition-all">
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 dark:border-slate-600'}`}
                  >
                    {task.completed && <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
                  </button>
                  <span className={`flex-1 text-sm font-medium transition-all ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700 dark:text-slate-200'}`}>
                    {task.text}
                  </span>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-600 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold font-arabic flex items-center gap-2">
          <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
          {lang === Language.AR ? 'المناسبات القادمة' : 'Upcoming Events'}
        </h3>
        
        <div className="grid grid-cols-1 gap-3">
          {ISLAMIC_EVENTS.map((event, idx) => {
            const isPassed = event.month < hj.month || (event.month === hj.month && event.day < hj.day);
            return (
              <div 
                key={idx}
                className={`flex items-center justify-between p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm ${isPassed ? 'opacity-50 grayscale' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl flex flex-col items-center justify-center font-bold">
                    <span className="text-lg">{event.day}</span>
                  </div>
                  <div>
                    <h4 className="font-bold font-arabic text-lg leading-tight">{lang === Language.AR ? event.name_ar : event.name_en}</h4>
                    <p className="text-xs text-slate-400">{event.day} / {event.month}</p>
                  </div>
                </div>
                {event.month === 9 && (
                   <span className="bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Ramadan</span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-3xl border border-blue-100 dark:border-blue-900/40">
        <h4 className="font-bold mb-2 text-blue-800 dark:text-blue-400">{lang === Language.AR ? 'فضل الأيام البيض' : 'White Days'}</h4>
        <p className="text-sm text-blue-600 dark:text-blue-300 leading-relaxed">
          {lang === Language.AR 
            ? 'يستحب صيام الأيام البيض من كل شهر هجري وهي: 13، 14، و 15.' 
            : 'It is recommended to fast on the White Days of each Islamic month: 13, 14, and 15.'}
        </p>
      </section>
    </div>
  );
};

export default Calendar;
