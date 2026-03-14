import React, { useState, useEffect, Suspense, useRef } from 'react';
import { Routes, Route, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Language, Theme } from './types';
import { Icons } from './constants';

// Pages
const Home = React.lazy(() => import('./pages/Home'));
const Quran = React.lazy(() => import('./pages/Quran'));
const Adhkar = React.lazy(() => import('./pages/Adhkar'));
const PrayerTimes = React.lazy(() => import('./pages/PrayerTimes'));
const Settings = React.lazy(() => import('./pages/Settings'));
const SurahReader = React.lazy(() => import('./pages/SurahReader'));
const Memorize = React.lazy(() => import('./pages/Memorize'));
const Qibla = React.lazy(() => import('./pages/Qibla'));
const Calendar = React.lazy(() => import('./pages/Calendar'));
const ProphetStories = React.lazy(() => import('./pages/ProphetStories'));
const NawawiHadith = React.lazy(() => import('./pages/NawawiHadith'));
const Sunan = React.lazy(() => import('./pages/Sunan'));

const Library = React.lazy(() => import('./pages/Library'));

const SplashScreen = ({ onStart, lang }: { onStart: () => void, lang: Language }) => {
  const [isFading, setIsFading] = useState(false);

  const handleStart = () => {
    setIsFading(true);
    onStart();
  };

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#021b1a] via-[#064e3b] to-[#010a0e] transition-opacity duration-1000 ${isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="relative mb-16">
        {/* Animated Islamic Geometric Pattern - Pure geometry, removed 'N' */}
        <div className="w-48 h-48 text-emerald-400/40 animate-[spin_30s_linear_infinite]">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current filter blur-[0.2px] drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">
            <path d="M50 0L61.23 38.77L100 50L61.23 61.23L50 100L38.77 61.23L0 50L38.77 38.77z" />
          </svg>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-28 h-28 bg-emerald-500/10 rounded-full blur-[60px] animate-pulse"></div>
        </div>
      </div>

      <div className="text-center animate-in fade-in slide-in-from-bottom-10 duration-1000">
        <h1 className="text-7xl font-black text-white mb-4 tracking-tighter font-arabic">نور | Noor</h1>
        <p className="text-emerald-300/40 text-[10px] tracking-[0.8em] uppercase font-bold mb-16">The Light of Guidance</p>
      </div>

      <button 
        onClick={handleStart}
        className="px-16 py-6 bg-emerald-600 hover:bg-emerald-500 text-white rounded-[2rem] shadow-[0_20px_50px_rgba(5,150,105,0.3)] transition-all active:scale-95 group relative overflow-hidden"
      >
        <span className="relative z-10 font-black tracking-[0.1em] font-arabic text-xl">{lang === Language.AR ? 'ابدأ الرحلة' : 'START JOURNEY'}</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      </button>

      <div className="absolute bottom-16 text-emerald-500/30 text-[9px] uppercase tracking-[0.4em] font-extrabold">
        Wisdom • Peace • Devotion
      </div>
    </div>
  );
};

const HeaderContent = ({ theme, setTheme, lang }: { theme: Theme, setTheme: any, lang: Language }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  return (
    <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {!isHome && (
          <button 
            onClick={() => navigate(-1)}
            className="p-3 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 transition-all text-slate-700 dark:text-slate-300 active:scale-90 border border-slate-200/50 dark:border-slate-700/50"
          >
            <svg className={`w-5 h-5 ${lang === Language.AR ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
        <h1 className="text-2xl font-black text-emerald-900 dark:text-emerald-400 font-arabic tracking-tight">نور | Noor</h1>
      </div>
      <div className="flex items-center gap-3">
         <button 
           onClick={() => setTheme((prev: Theme) => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT)}
           className="p-3 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 transition-all shadow-sm active:scale-90 border border-slate-200/50 dark:border-slate-700/50"
         >
           {theme === Theme.LIGHT ? (
             <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
           ) : (
             <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
           )}
         </button>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.AR);
  const [theme, setTheme] = useState<Theme>(Theme.LIGHT);
  const [showSplash, setShowSplash] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.dir = lang === Language.AR ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    if (theme === Theme.DARK) {
      document.body.classList.add('bg-slate-900', 'text-white');
      document.body.classList.remove('bg-slate-50', 'text-slate-900');
    } else {
      document.body.classList.add('bg-slate-50', 'text-slate-900');
      document.body.classList.remove('bg-slate-900', 'text-white');
    }
  }, [lang, theme]);

  const handleStartApp = () => {
    // A very short peaceful spiritual chime for the entrance
    const chime = new Audio("https://www.soundjay.com/nature/sounds/rain-chime-01.mp3");
    chime.volume = 0.4;
    chime.play().catch(e => console.log("Sound play prevented", e));
    
    // Ensure we start at the home page
    navigate('/');
    
    setTimeout(() => setShowSplash(false), 800);
  };

  return (
    <div className={`min-h-screen flex flex-col ${theme === Theme.DARK ? 'dark' : ''} font-arabic`}>
      {showSplash && <SplashScreen onStart={handleStartApp} lang={lang} />}
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-3xl border-b border-slate-200/40 dark:border-slate-800/40">
        <HeaderContent theme={theme} setTheme={setTheme} lang={lang} />
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-32 max-w-5xl mx-auto w-full px-6 pt-6 islamic-pattern overflow-x-hidden">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/quran" element={<Quran lang={lang} />} />
            <Route path="/quran/:id" element={<SurahReader lang={lang} />} />
            <Route path="/memorize" element={<Memorize lang={lang} />} />
            <Route path="/adhkar" element={<Adhkar lang={lang} />} />
            <Route path="/prayer" element={<PrayerTimes lang={lang} />} />
            <Route path="/library" element={<Library lang={lang} />} />
            <Route path="/qibla" element={<Qibla lang={lang} />} />
            <Route path="/calendar" element={<Calendar lang={lang} />} />
            <Route path="/prophets" element={<ProphetStories lang={lang} />} />
            <Route path="/nawawi" element={<NawawiHadith lang={lang} />} />
            <Route path="/sunan" element={<Sunan lang={lang} />} />
            <Route path="/settings" element={<Settings lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />} />
          </Routes>
        </Suspense>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl border-t border-slate-200/30 dark:border-slate-800/30 safe-area-inset-bottom z-[60]">
        <div className="max-w-5xl mx-auto px-6 h-24 lg:h-28 flex items-center justify-around lg:justify-center lg:gap-12">
          <NavItem to="/" icon={<Icons.Home />} label={lang === Language.AR ? 'الرئيسية' : 'Home'} />
          <NavItem to="/quran" icon={<Icons.Quran />} label={lang === Language.AR ? 'القرآن' : 'Quran'} />
          <NavItem to="/library" icon={<Icons.Library />} label={lang === Language.AR ? 'المكتبة' : 'Library'} />
          <NavItem to="/memorize" icon={<Icons.Memorize />} label={lang === Language.AR ? 'المحفظ' : 'Hifz'} />
          <NavItem to="/prayer" icon={<Icons.Pray />} label={lang === Language.AR ? 'الصلاة' : 'Prayer'} />
          <NavItem to="/adhkar" icon={<Icons.Dua />} label={lang === Language.AR ? 'الأذكار' : 'Adhkar'} />
          <NavItem to="/sunan" icon={<Icons.Sunan />} label={lang === Language.AR ? 'السنن' : 'Sunan'} />
          <NavItem to="/settings" icon={<Icons.Settings />} label={lang === Language.AR ? 'الإعدادات' : 'Settings'} />
        </div>
      </nav>
    </div>
  );
};

const NavItem: React.FC<{ to: string, icon: React.ReactNode, label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <NavLink 
      to={to} 
      className={`flex flex-col items-center gap-2 transition-all duration-300 group ${isActive ? 'text-emerald-700 dark:text-emerald-400 scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
    >
      <div className={`p-3 rounded-[1.25rem] transition-all duration-300 ${isActive ? 'bg-emerald-100 dark:bg-emerald-900/40 shadow-inner' : 'group-active:scale-90'}`}>
        {icon}
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </NavLink>
  );
};

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-10 w-10 border-2 border-emerald-600 border-t-transparent shadow-emerald-500/20 shadow-xl"></div>
  </div>
);

export default App;