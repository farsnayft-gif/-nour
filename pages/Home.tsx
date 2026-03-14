import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Language, PrayerTimes as IPrayerTimes } from '../types';
import { getDailyInsight } from '../services/geminiService';

const Home: React.FC<{ lang: Language }> = ({ lang }) => {
  const navigate = useNavigate();
  const [insight, setInsight] = useState<any>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loadingInsight, setLoadingInsight] = useState(true);
  const [prayerTimes, setPrayerTimes] = useState<IPrayerTimes | null>(null);
  const [nextPrayer, setNextPrayer] = useState<{ name: string, time: string, remaining: string } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      const data = await getDailyInsight(lang);
      setInsight(data);
      setLoadingInsight(false);
    };
    fetchInsight();
  }, [lang]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      fetch(`https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=4`)
        .then(res => res.json())
        .then(data => {
          setPrayerTimes(data.data.timings);
        })
        .catch(err => {
          console.error("Prayer times fetch failed", err);
          // Fallback to Makkah if fetch fails
          fetch(`https://api.aladhan.com/v1/timings?latitude=21.4225&longitude=39.8262&method=4`)
            .then(res => res.json())
            .then(data => setPrayerTimes(data.data.timings))
            .catch(e => console.error("Fallback fetch failed", e));
        });
    }, (err) => {
      console.error("Location error", err);
      // Fallback to Makkah if location fails
      fetch(`https://api.aladhan.com/v1/timings?latitude=21.4225&longitude=39.8262&method=4`)
        .then(res => res.json())
        .then(data => setPrayerTimes(data.data.timings))
        .catch(e => console.error("Fallback fetch failed", e));
    });
  }, []);

  useEffect(() => {
    if (!prayerTimes) return;

    const calculateNext = () => {
      const now = new Date();
      const prayers = [
        { id: 'Fajr', ar: 'الفجر', en: 'Fajr' },
        { id: 'Dhuhr', ar: 'الظهر', en: 'Dhuhr' },
        { id: 'Asr', ar: 'العصر', en: 'Asr' },
        { id: 'Maghrib', ar: 'المغرب', en: 'Maghrib' },
        { id: 'Isha', ar: 'العشاء', en: 'Isha' }
      ];

      let next = null;
      for (const p of prayers) {
        const timeVal = prayerTimes[p.id as keyof IPrayerTimes] as string;
        if (!timeVal) continue;
        const [hours, minutes] = timeVal.split(':').map(Number);
        const pDate = new Date();
        pDate.setHours(hours, minutes, 0);

        if (pDate > now) {
          const diff = pDate.getTime() - now.getTime();
          next = {
            name: lang === Language.AR ? p.ar : p.en,
            time: timeVal,
            remaining: formatDuration(diff)
          };
          break;
        }
      }

      if (!next) {
        const [hours, minutes] = (prayerTimes.Fajr as string).split(':').map(Number);
        const pDate = new Date();
        pDate.setDate(pDate.getDate() + 1);
        pDate.setHours(hours, minutes, 0);
        const diff = pDate.getTime() - now.getTime();
        next = {
          name: lang === Language.AR ? 'الفجر' : 'Fajr',
          time: prayerTimes.Fajr as string,
          remaining: formatDuration(diff)
        };
      }
      setNextPrayer(next);
    };

    calculateNext();
    const interval = setInterval(calculateNext, 1000);
    return () => clearInterval(interval);
  }, [prayerTimes, lang]);

  const formatDuration = (ms: number) => {
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
    // Explicit English numbers for timer
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  // Fixed locale tags to use valid -u- Unicode extensions for Latin numerals
  const hijriDate = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-nu-latn', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(currentTime);

  const gregorianDate = new Intl.DateTimeFormat('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }).format(currentTime);

  const gregorianDateAr = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }).format(currentTime);

  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      <section className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-10 rounded-[3rem] shadow-2xl shadow-emerald-900/30 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
               <p className="text-emerald-100/60 text-[11px] font-black uppercase tracking-[0.3em] mb-2">
                 {lang === Language.AR ? gregorianDateAr : gregorianDate}
               </p>
               <h2 className="text-4xl font-black font-arabic tracking-tight">{hijriDate}</h2>
            </div>
            <div className="text-right">
               <p className="text-5xl font-black tracking-tighter tabular-nums drop-shadow-md">
                 {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
               </p>
            </div>
          </div>
          
          <div className="flex justify-between items-end mt-12 pt-10 border-t border-white/10">
            <div>
              <p className="text-emerald-200/40 text-[10px] font-black uppercase tracking-[0.3em] mb-2">{lang === Language.AR ? 'الصلاة القادمة' : 'NEXT PRAYER'}</p>
              <h3 className="text-4xl font-black font-arabic flex items-baseline gap-4">
                {nextPrayer ? (
                  <>{nextPrayer.name} <span className="text-xl font-medium opacity-40 font-sans tabular-nums">{nextPrayer.time}</span></>
                ) : (
                  <span className="animate-pulse opacity-30 text-2xl">...</span>
                )}
              </h3>
            </div>
            <div className="text-right">
              <p className="text-emerald-200/40 text-[10px] font-black uppercase tracking-[0.3em] mb-2">{lang === Language.AR ? 'متبقي' : 'REMAINING'}</p>
              <p className="text-4xl font-black tracking-tighter tabular-nums text-emerald-400 drop-shadow-sm">
                {nextPrayer ? nextPrayer.remaining : '--:--:--'}
              </p>
            </div>
          </div>
        </div>
        {/* Abstract Geometry Background */}
        <div className="absolute -top-10 -right-10 w-64 h-64 opacity-[0.05] pointer-events-none transform rotate-12">
           <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
             <path d="M50 0L61.23 38.77L100 50L61.23 61.23L50 100L38.77 61.23L0 50L38.77 38.77z" />
           </svg>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6 px-2">
          <h3 className="text-2xl font-black font-arabic flex items-center gap-4">
            <span className="w-2 h-8 bg-emerald-600 rounded-full shadow-[0_0_15px_rgba(5,150,105,0.4)]"></span>
            {lang === Language.AR ? 'إشراقة اليوم' : 'Daily Insight'}
          </h3>
        </div>
        {loadingInsight ? (
          <div className="animate-pulse bg-white dark:bg-slate-800 p-10 rounded-[2.5rem] h-64 shadow-sm"></div>
        ) : insight ? (
          <div className="bg-white dark:bg-slate-800 p-10 rounded-[3rem] border border-slate-200/50 dark:border-slate-800 shadow-[0_15px_50px_rgba(0,0,0,0.02)] transition-all hover:shadow-xl group relative overflow-hidden">
            <h4 className="text-emerald-700 dark:text-emerald-400 font-black mb-6 uppercase text-[11px] tracking-[0.4em]">{insight.title}</h4>
            <p className="text-3xl font-arabic leading-[1.8] mb-6 text-slate-800 dark:text-slate-100 font-bold italic tracking-tight">"{insight.content}"</p>
            <p className="text-sm text-slate-400 dark:text-slate-500 font-bold mb-8 italic">— {insight.reference}</p>
            <div className="pt-8 border-t border-slate-100 dark:border-slate-700/50 space-y-5">
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed"><span className="font-black text-emerald-600 dark:text-emerald-500 mr-2">{lang === Language.AR ? 'التأمل:' : 'Reflect:'}</span>{insight.explanation}</p>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed"><span className="font-black text-amber-600 dark:text-amber-500 mr-2">{lang === Language.AR ? 'العمل به:' : 'Apply:'}</span>{insight.application}</p>
            </div>
            {/* Soft geometric accent */}
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-16 -mb-16"></div>
          </div>
        ) : (
          <div className="p-10 text-center text-slate-400 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-800">Connection error. Please check your network.</div>
        )}
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
         <button 
           onClick={() => navigate('/qibla')}
           className="flex flex-col items-center justify-center p-10 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 group hover:bg-amber-50 dark:hover:bg-amber-900/10 transition-all shadow-sm active:scale-95 border-b-4 border-b-amber-500/10"
         >
           <div className="w-20 h-20 bg-amber-50 dark:bg-amber-900/30 rounded-[1.75rem] flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform text-amber-600 shadow-sm">
             <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
           </div>
           <span className="font-black font-arabic text-xl tracking-tight">{lang === Language.AR ? 'القبلة' : 'Qibla'}</span>
         </button>
         <button 
           onClick={() => navigate('/calendar')}
           className="flex flex-col items-center justify-center p-10 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 group hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all shadow-sm active:scale-95 border-b-4 border-b-blue-500/10"
         >
           <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/30 rounded-[1.75rem] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-blue-600 shadow-sm">
             <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
           </div>
           <span className="font-black font-arabic text-xl tracking-tight">{lang === Language.AR ? 'التقويم' : 'Calendar'}</span>
         </button>
         <button 
           onClick={() => navigate('/library')}
           className="flex flex-col items-center justify-center p-10 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 group hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all shadow-sm active:scale-95 border-b-4 border-b-emerald-500/10"
         >
           <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-900/30 rounded-[1.75rem] flex items-center justify-center mb-6 group-hover:-rotate-12 transition-transform text-emerald-600 shadow-sm">
             <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
           </div>
           <span className="font-black font-arabic text-xl tracking-tight">{lang === Language.AR ? 'المكتبة' : 'Library'}</span>
         </button>
         <button 
           onClick={() => navigate('/prophets')}
           className="flex flex-col items-center justify-center p-10 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 group hover:bg-teal-50 dark:hover:bg-teal-900/10 transition-all shadow-sm active:scale-95 border-b-4 border-b-teal-500/10"
         >
           <div className="w-20 h-20 bg-teal-50 dark:bg-teal-900/30 rounded-[1.75rem] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-teal-600 shadow-sm">
             <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
           </div>
           <span className="font-black font-arabic text-xl tracking-tight">{lang === Language.AR ? 'قصص الأنبياء' : 'Prophets'}</span>
         </button>
         <button 
           onClick={() => navigate('/nawawi')}
           className="flex flex-col items-center justify-center p-10 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 group hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-all shadow-sm active:scale-95 border-b-4 border-b-orange-500/10"
         >
           <div className="w-20 h-20 bg-orange-50 dark:bg-orange-900/30 rounded-[1.75rem] flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform text-orange-600 shadow-sm">
             <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
           </div>
           <span className="font-black font-arabic text-xl tracking-tight">{lang === Language.AR ? 'الأربعون النووية' : 'Hadith'}</span>
         </button>
         <button 
           onClick={() => navigate('/sunan')}
           className="flex flex-col items-center justify-center p-10 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 group hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-all shadow-sm active:scale-95 border-b-4 border-b-purple-500/10"
         >
           <div className="w-20 h-20 bg-purple-50 dark:bg-purple-900/30 rounded-[1.75rem] flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform text-purple-600 shadow-sm">
             <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
           </div>
           <span className="font-black font-arabic text-xl tracking-tight">{lang === Language.AR ? 'السنن النبوية' : 'Sunan'}</span>
         </button>
      </section>
    </div>
  );
};

export default Home;