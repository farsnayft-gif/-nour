
import React, { useState, useEffect } from 'react';
import { Language, PrayerTimes as IPrayerTimes } from '../types';

const PrayerTimes: React.FC<{ lang: Language }> = ({ lang }) => {
  const [times, setTimes] = useState<IPrayerTimes | null>(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState<{lat: number, lon: number} | null>(null);

  useEffect(() => {
    const handleSuccess = (pos: GeolocationPosition) => {
      setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude });
    };

    const handleError = (err: GeolocationPositionError) => {
      console.warn("Geolocation warning:", err.message);
      // Fallback to Makkah location if geolocation is denied or fails
      setLocation({ lat: 21.4225, lon: 39.8262 });
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 600000
    });
  }, []);

  useEffect(() => {
    if (location) {
      setLoading(true);
      fetch(`https://api.aladhan.com/v1/timings?latitude=${location.lat}&longitude=${location.lon}&method=4`)
        .then(res => res.json())
        .then(data => {
          setTimes(data.data.timings);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Prayer Times Fetch Error:", err);
          setLoading(false);
        });
    }
  }, [location]);

  const prayerNames: Record<string, { ar: string, en: string, icon: string }> = {
    Fajr: { ar: 'الفجر', en: 'Fajr', icon: '🌅' },
    Sunrise: { ar: 'الشروق', en: 'Sunrise', icon: '☀️' },
    Dhuhr: { ar: 'الظهر', en: 'Dhuhr', icon: '🌞' },
    Asr: { ar: 'العصر', en: 'Asr', icon: '🌇' },
    Maghrib: { ar: 'المغرب', en: 'Maghrib', icon: '🌑' },
    Isha: { ar: 'العشاء', en: 'Isha', icon: '🌙' },
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold font-arabic text-emerald-900 dark:text-emerald-100">{lang === Language.AR ? 'مواقيت الصلاة' : 'Prayer Timings'}</h2>
        <p className="text-sm text-slate-500 font-medium">{lang === Language.AR ? 'دقة عالية بناءً على موقعك الحالي' : 'High precision based on your location'}</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-24 bg-white dark:bg-slate-800 rounded-3xl animate-pulse"></div>
          ))}
        </div>
      ) : times && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(prayerNames).map(([key, info]) => {
            const timeStr = times[key as keyof IPrayerTimes];
            return (
              <div 
                key={key} 
                className="flex items-center justify-between p-6 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm transition-all hover:translate-x-1 hover:shadow-md"
              >
                <div className="flex items-center gap-5">
                  <span className="text-3xl bg-emerald-50 dark:bg-emerald-900/20 w-14 h-14 flex items-center justify-center rounded-2xl shadow-inner">{info.icon}</span>
                  <div>
                    <h4 className="font-bold text-xl font-arabic text-slate-800 dark:text-slate-100">{lang === Language.AR ? info.ar : info.en}</h4>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">{key}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold font-mono text-emerald-800 dark:text-emerald-400 tracking-tighter">{timeStr}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-800/40 mt-8">
        <h4 className="font-bold mb-2 text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          {lang === Language.AR ? 'تنبيه' : 'Note'}
        </h4>
        <p className="text-sm text-emerald-700 dark:text-emerald-300 leading-relaxed">
          {lang === Language.AR 
            ? 'يتم حساب المواقيت بناءً على إحداثيات موقعك الجغرافي لضمان أعلى دقة ممكنة.' 
            : 'Prayer timings are calculated based on your geographic coordinates to ensure maximum accuracy.'}
        </p>
      </div>

      <button className="w-full py-4 text-slate-500 dark:text-slate-400 text-sm font-bold flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
        {lang === Language.AR ? 'إعدادات الحساب المتقدمة' : 'Advanced Calculation Settings'}
      </button>
    </div>
  );
};

export default PrayerTimes;
