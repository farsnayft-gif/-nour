
import React from 'react';
import { Language, Theme } from '../types';

interface SettingsProps {
  lang: Language;
  setLang: (l: Language) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
}

const Settings: React.FC<SettingsProps> = ({ lang, setLang, theme, setTheme }) => {
  return (
    <div className="space-y-8 pb-12">
      <h2 className="text-2xl font-bold">{lang === Language.AR ? 'الإعدادات' : 'Settings'}</h2>

      {/* Language Section */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">{lang === Language.AR ? 'اللغة' : 'LANGUAGE'}</h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setLang(Language.AR)}
            className={`p-4 rounded-2xl border transition-all ${lang === Language.AR ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700'}`}
          >
            <span className="block font-bold">العربية</span>
            <span className="text-[10px] opacity-60 uppercase">Arabic</span>
          </button>
          <button 
            onClick={() => setLang(Language.EN)}
            className={`p-4 rounded-2xl border transition-all ${lang === Language.EN ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700'}`}
          >
            <span className="block font-bold">English</span>
            <span className="text-[10px] opacity-60 uppercase">English</span>
          </button>
        </div>
      </section>

      {/* Appearance */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">{lang === Language.AR ? 'المظهر' : 'APPEARANCE'}</h3>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-100 dark:border-slate-700 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              </div>
              <div>
                <p className="font-bold">{lang === Language.AR ? 'الوضع الليلي' : 'Dark Mode'}</p>
                <p className="text-xs text-slate-500">{lang === Language.AR ? 'مريح للعين في المساء' : 'Save battery and eye strain'}</p>
              </div>
            </div>
            <button 
              onClick={() => setTheme(theme === Theme.LIGHT ? Theme.DARK : Theme.LIGHT)}
              className={`w-14 h-8 rounded-full transition-colors relative ${theme === Theme.DARK ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-slate-700'}`}
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${lang === Language.AR ? (theme === Theme.DARK ? '-translate-x-7' : '-translate-x-1') : (theme === Theme.DARK ? 'translate-x-7' : 'translate-x-1')}`}></div>
            </button>
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">{lang === Language.AR ? 'التنبيهات' : 'NOTIFICATIONS'}</h3>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-100 dark:border-slate-700 divide-y divide-slate-50 dark:divide-slate-700">
           <div className="flex items-center justify-between py-3">
              <span className="font-medium">{lang === Language.AR ? 'الأذان الكامل' : 'Full Athan'}</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-emerald-600" />
           </div>
           <div className="flex items-center justify-between py-3">
              <span className="font-medium">{lang === Language.AR ? 'أذكار الصباح والمساء' : 'Morning/Evening Adhkar'}</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-emerald-600" />
           </div>
        </div>
      </section>

      {/* About */}
      <section className="pt-8 text-center opacity-40">
        <h1 className="text-2xl font-bold font-arabic mb-1">نور | Noor</h1>
        <p className="text-xs">Version 1.0.0 • Production Ready</p>
        <p className="text-xs mt-2 font-medium">
          {lang === Language.AR ? 'تم التطوير بواسطة: فارس محمد نايفة' : 'Developed by: Fares Mohammed Nayfeh'}
        </p>
        <p className="text-[10px] mt-4 uppercase tracking-tighter">Developed with Spiritual Guidance & Modern Technology</p>
      </section>
    </div>
  );
};

export default Settings;
