
import React, { useState } from 'react';
import { Language } from '../types';

interface SunnahCategory {
  id: string;
  title: string;
  en: string;
  icon: string;
  description: string;
  enDescription: string;
}

const SUNNAH_CATEGORIES: SunnahCategory[] = [
  {
    id: 'daily',
    title: 'سنن الاستيقاظ والنوم',
    en: 'Waking & Sleeping',
    icon: '🌙',
    description: 'السنن المتعلقة بآداب النوم والاستيقاظ من السنة النبوية.',
    enDescription: 'Sunnahs related to sleeping and waking up habits.'
  },
  {
    id: 'prayer',
    title: 'سنن الصلاة والوضوء',
    en: 'Prayer & Wudu',
    icon: '🕌',
    description: 'السنن الرواتب، وآداب الوضوء، والسنن المهجورة في الصلاة.',
    enDescription: 'Voluntary prayers, wudu etiquettes, and prayer Sunnahs.'
  },
  {
    id: 'social',
    title: 'سنن التعامل الاجتماعي',
    en: 'Social Etiquettes',
    icon: '🤝',
    description: 'إفشاء السلام، آداب المجلس، والتعامل مع الناس.',
    enDescription: 'Greeting, gathering etiquettes, and social interactions.'
  },
  {
    id: 'food',
    title: 'سنن الطعام والشراب',
    en: 'Food & Drink',
    icon: '🥣',
    description: 'آداب الأكل والشرب كما وردت عن النبي ﷺ.',
    enDescription: 'Etiquettes of eating and drinking from the Sunnah.'
  },
  {
    id: 'travel',
    title: 'سنن السفر واللباس',
    en: 'Travel & Dress',
    icon: '🌍',
    description: 'آداب السفر، واللباس، والزينة في الإسلام.',
    enDescription: 'Travel etiquettes, dressing, and grooming.'
  },
  {
    id: 'forgotten',
    title: 'سنن مهجورة',
    en: 'Forgotten Sunnahs',
    icon: '✨',
    description: 'سنن صحيحة قلّ العمل بها في زماننا هذا.',
    enDescription: 'Authentic Sunnahs that are rarely practiced today.'
  }
];

const Sunan: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selectedCategory, setSelectedCategory] = useState<SunnahCategory | null>(null);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<any>(null);

  const handleSelectCategory = async (cat: SunnahCategory) => {
    setSelectedCategory(cat);
    setLoading(true);
    setContent(null);

    try {
      const { expandLibraryItem } = await import('../services/geminiService');
      const title = lang === Language.AR ? `جميع ${cat.title}` : `All ${cat.en} Sunnahs`;
      const prompt = lang === Language.AR 
        ? `اذكر لي جميع السنن النبوية المتعلقة بـ "${cat.title}" بالتفصيل، مع ذكر الأحاديث الدالة عليها والدروس المستفادة.`
        : `List all Prophetic Sunnahs related to "${cat.en}" in detail, including relevant hadiths and lessons learned.`;
      
      const data = await expandLibraryItem(title, prompt, lang);
      if (data) {
        setContent(data);
      }
    } catch (error) {
      console.error("Failed to fetch Sunnahs", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      <section className="text-center py-6">
        <h2 className="text-4xl font-black font-arabic text-emerald-900 dark:text-emerald-400 mb-2">
          {lang === Language.AR ? 'السنن النبوية' : 'Prophetic Sunnahs'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          {lang === Language.AR ? 'إحياء سنة النبي ﷺ في حياتنا اليومية' : 'Reviving the Sunnah of the Prophet ﷺ in our daily lives'}
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {SUNNAH_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleSelectCategory(cat)}
            className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-right group relative overflow-hidden"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">{cat.icon}</div>
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600">
                 <svg className={`w-5 h-5 ${lang === Language.AR ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                 </svg>
              </div>
            </div>
            <h3 className="text-2xl font-black font-arabic text-slate-800 dark:text-slate-100 mb-2 group-hover:text-emerald-600 transition-colors">
              {lang === Language.AR ? cat.title : cat.en}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {lang === Language.AR ? cat.description : cat.enDescription}
            </p>
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl -mr-12 -mb-12"></div>
          </button>
        ))}
      </div>

      {selectedCategory && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md" onClick={() => setSelectedCategory(null)}></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[3rem] shadow-2xl animate-in zoom-in-95 duration-300 border border-slate-200/50 dark:border-slate-800">
            <div className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-10 py-8 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{selectedCategory.icon}</span>
                <h3 className="text-2xl font-black font-arabic text-emerald-900 dark:text-emerald-400">
                  {lang === Language.AR ? selectedCategory.title : selectedCategory.en}
                </h3>
              </div>
              <button onClick={() => setSelectedCategory(null)} className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10">
              {loading ? (
                <div className="space-y-8 animate-pulse">
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-3/4"></div>
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-full"></div>
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-5/6"></div>
                  <p className="text-center text-emerald-600/40 font-black text-xs uppercase tracking-[0.3em] pt-4">
                    {lang === Language.AR ? 'نور يستعرض السنن...' : 'Noor is exploring the Sunnahs...'}
                  </p>
                </div>
              ) : content && (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-700">
                    <p className="text-xl font-arabic leading-[2] text-slate-800 dark:text-slate-100 whitespace-pre-wrap">
                      {content.fullContent}
                    </p>
                  </div>
                  
                  <div className="space-y-6">
                    <h4 className="text-amber-600 dark:text-amber-400 font-black uppercase text-xs tracking-[0.3em]">
                      {lang === Language.AR ? 'الدروس والفوائد' : 'LESSONS & BENEFITS'}
                    </h4>
                    <ul className="space-y-4">
                      {content.lessons.map((lesson: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-4 text-lg font-arabic text-slate-600 dark:text-slate-300">
                          <span className="w-2 h-2 bg-amber-500 rounded-full mt-3 flex-shrink-0"></span>
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-8 bg-emerald-50 dark:bg-emerald-900/20 rounded-[2rem] border border-emerald-100 dark:border-emerald-800/50">
                    <h4 className="text-emerald-700 dark:text-emerald-400 font-black uppercase text-xs tracking-[0.3em] mb-4">
                      {lang === Language.AR ? 'الأثر الروحي' : 'SPIRITUAL IMPACT'}
                    </h4>
                    <p className="text-lg font-arabic italic text-emerald-900 dark:text-emerald-300 leading-relaxed">
                      {content.spiritualContext}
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

export default Sunan;
