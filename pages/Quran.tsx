
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Language, Surah } from '../types';

const Quran: React.FC<{ lang: Language }> = ({ lang }) => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/surah')
      .then(res => res.json())
      .then(data => {
        setSurahs(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Quran list fetch failed", err);
        setLoading(false);
      });
  }, []);

  const filteredSurahs = surahs.filter(s => 
    s.name.includes(searchTerm) || 
    s.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.number.toString() === searchTerm
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold font-arabic">{lang === Language.AR ? 'القرآن الكريم' : 'The Holy Quran'}</h2>
        <div className="relative">
          <input 
            type="text" 
            placeholder={lang === Language.AR ? 'ابحث عن سورة...' : 'Search for a Surah...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-4 pr-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
          />
          <svg className={`absolute ${lang === Language.AR ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-20 bg-white dark:bg-slate-800 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredSurahs.map((surah) => (
            <button
              key={surah.number}
              onClick={() => navigate(`/quran/${surah.number}`)}
              className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all text-right group"
            >
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-emerald-50 dark:bg-emerald-900/30 rounded-xl text-emerald-700 dark:text-emerald-400 font-bold rotate-45 group-hover:rotate-0 transition-transform">
                <span className="-rotate-45 group-hover:rotate-0 transition-transform">{surah.number}</span>
              </div>
              <div className="flex-1 flex justify-between items-center">
                <div className="text-right">
                  <h4 className="font-bold text-lg font-arabic">{surah.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{surah.revelationType === 'Meccan' ? (lang === Language.AR ? 'مكية' : 'Meccan') : (lang === Language.AR ? 'مدنية' : 'Medinan')} • {surah.numberOfAyahs} {lang === Language.AR ? 'آية' : 'Ayahs'}</p>
                </div>
                <div className="text-left">
                   <h4 className="font-medium text-slate-600 dark:text-slate-300">{surah.englishName}</h4>
                   <p className="text-[10px] text-slate-400 uppercase tracking-wider">{surah.englishNameTranslation}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Quran;
