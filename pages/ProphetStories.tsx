
import React, { useState } from 'react';
import { Language } from '../types';
import { expandLibraryItem } from '../services/geminiService';

const PROPHETS = [
  { name: 'آدم', english: 'Adam' },
  { name: 'إدريس', english: 'Idris' },
  { name: 'نوح', english: 'Nuh' },
  { name: 'هود', english: 'Hud' },
  { name: 'صالح', english: 'Salih' },
  { name: 'إبراهيم', english: 'Ibrahim' },
  { name: 'لوط', english: 'Lut' },
  { name: 'إسماعيل', english: 'Ismail' },
  { name: 'إسحاق', english: 'Ishaq' },
  { name: 'يعقوب', english: 'Yaqub' },
  { name: 'يوسف', english: 'Yusuf' },
  { name: 'أيوب', english: 'Ayyub' },
  { name: 'شعيب', english: 'Shu\'ayb' },
  { name: 'موسى', english: 'Musa' },
  { name: 'هارون', english: 'Harun' },
  { name: 'ذو الكفل', english: 'Dhul-Kifl' },
  { name: 'داود', english: 'Dawud' },
  { name: 'سليمان', english: 'Sulayman' },
  { name: 'إلياس', english: 'Ilyas' },
  { name: 'اليسع', english: 'Al-Yasa' },
  { name: 'يونس', english: 'Yunus' },
  { name: 'زكريا', english: 'Zakariyya' },
  { name: 'يحيى', english: 'Yahya' },
  { name: 'عيسى', english: 'Isa' },
  { name: 'محمد ﷺ', english: 'Muhammad ﷺ' }
];

const ProphetStories: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selectedProphet, setSelectedProphet] = useState<any>(null);
  const [story, setStory] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleReadStory = async (prophet: any) => {
    setSelectedProphet(prophet);
    setLoading(true);
    setStory(null);
    
    const title = lang === Language.AR ? `قصة ${prophet.name} عليه السلام كاملة` : `Full Story of Prophet ${prophet.english}`;
    const content = lang === Language.AR 
      ? `احكِ لي قصة ${prophet.name} عليه السلام كاملة ومفصلة من البداية إلى النهاية، مع ذكر جميع الأحداث الهامة والمعجزات والدروس المستفادة بشكل شامل.` 
      : `Tell me the full and detailed story of Prophet ${prophet.english} from beginning to end, including all major events, miracles, and comprehensive lessons learned.`;
    
    const data = await expandLibraryItem(title, content, lang);
    if (data) {
      setStory(data);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      <section className="text-center py-6">
        <h2 className="text-4xl font-black font-arabic text-emerald-900 dark:text-emerald-400 mb-2">
          {lang === Language.AR ? 'قصص الأنبياء' : 'Stories of the Prophets'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          {lang === Language.AR ? 'قصص وعبر من حياة الأنبياء عليهم السلام' : 'Stories and lessons from the lives of the Prophets'}
        </p>
      </section>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {PROPHETS.map((prophet, idx) => (
          <button
            key={idx}
            onClick={() => handleReadStory(prophet)}
            className="bg-white dark:bg-slate-800 p-6 rounded-[2rem] border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
          >
            <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:rotate-12 transition-transform">
               <span className="text-emerald-600 dark:text-emerald-400 font-black">{idx + 1}</span>
            </div>
            <h3 className="text-xl font-black font-arabic text-slate-800 dark:text-slate-100 text-center">
              {lang === Language.AR ? prophet.name : prophet.english}
            </h3>
          </button>
        ))}
      </div>

      {selectedProphet && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md" onClick={() => setSelectedProphet(null)}></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[3rem] shadow-2xl animate-in zoom-in-95 duration-300 border border-slate-200/50 dark:border-slate-800">
            <div className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-10 py-8 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-3xl font-black font-arabic text-emerald-900 dark:text-emerald-400">
                {lang === Language.AR ? `قصة ${selectedProphet.name}` : `Story of ${selectedProphet.english}`}
              </h3>
              <button onClick={() => setSelectedProphet(null)} className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10">
              {loading ? (
                <div className="space-y-8 animate-pulse">
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-3/4"></div>
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-full"></div>
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-5/6"></div>
                  <div className="h-64 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem]"></div>
                  <p className="text-center text-emerald-600/40 font-black text-xs uppercase tracking-[0.3em]">
                    {lang === Language.AR ? 'نور يستحضر القصة...' : 'Noor is recalling the story...'}
                  </p>
                </div>
              ) : story && (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <p className="text-2xl font-arabic leading-[2] text-slate-800 dark:text-slate-100">
                    {story.fullContent}
                  </p>
                  
                  <div className="space-y-6">
                    <h4 className="text-amber-600 dark:text-amber-400 font-black uppercase text-xs tracking-[0.3em]">
                      {lang === Language.AR ? 'الدروس والعبر' : 'LESSONS & WISDOM'}
                    </h4>
                    <ul className="space-y-4">
                      {story.lessons.map((lesson: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-4 text-lg font-arabic text-slate-600 dark:text-slate-300">
                          <span className="w-2 h-2 bg-amber-500 rounded-full mt-3 flex-shrink-0"></span>
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-8 bg-emerald-50 dark:bg-emerald-900/20 rounded-[2rem] border border-emerald-100 dark:border-emerald-800/50">
                    <h4 className="text-emerald-700 dark:text-emerald-400 font-black uppercase text-xs tracking-[0.3em] mb-4">
                      {lang === Language.AR ? 'السياق الروحي' : 'SPIRITUAL CONTEXT'}
                    </h4>
                    <p className="text-lg font-arabic italic text-emerald-900 dark:text-emerald-300 leading-relaxed">
                      {story.spiritualContext}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProphetStories;
