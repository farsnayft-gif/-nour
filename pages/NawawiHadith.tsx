
import React, { useState, useEffect } from 'react';
import { Language } from '../types';

interface Hadith {
  number: number;
  title: string;
  arabic: string;
  translation: string;
}

const NAWAWI_TITLES = [
  { number: 1, title: 'إنما الأعمال بالنيات', en: 'Actions are by Intentions' },
  { number: 2, title: 'الإسلام والإيمان والإحسان', en: 'Islam, Iman, Ihsan' },
  { number: 3, title: 'أركان الإسلام', en: 'Pillars of Islam' },
  { number: 4, title: 'مراحل الخلق', en: 'Stages of Creation' },
  { number: 5, title: 'النهي عن البدع', en: 'Rejection of Innovation' },
  { number: 6, title: 'الحلال بين والحرام بين', en: 'Halal and Haram are Clear' },
  { number: 7, title: 'الدين النصيحة', en: 'Religion is Sincerity' },
  { number: 8, title: 'حرمة دم المسلم وماله', en: 'Sanctity of a Muslim' },
  { number: 9, title: 'التكليف بما يستطاع', en: 'Obligations and Ability' },
  { number: 10, title: 'الطيب من الكسب والعمل', en: 'Lawful Provision' },
  { number: 11, title: 'ترك الشبهات', en: 'Leaving Doubtful Matters' },
  { number: 12, title: 'ترك ما لا يعني', en: 'Leaving What Does Not Concern You' },
  { number: 13, title: 'حب الخير للغير', en: 'Loving for Others What You Love for Yourself' },
  { number: 14, title: 'متى يهدر دم المسلم؟', en: 'Prohibition of Shedding Blood' },
  { number: 15, title: 'إكرام الضيف وحسن الكلام', en: 'Hospitality and Good Speech' },
  { number: 16, title: 'النهي عن الغضب', en: 'Prohibition of Anger' },
  { number: 17, title: 'الإحسان في كل شيء', en: 'Excellence in All Things' },
  { number: 18, title: 'خلق المسلم', en: 'Character of a Muslim' },
  { number: 19, title: 'الاستعانة بالله وحفظه', en: 'Mindfulness of Allah' },
  { number: 20, title: 'الحياء من الإيمان', en: 'Modesty' },
  { number: 21, title: 'الاستقامة', en: 'Steadfastness' },
  { number: 22, title: 'طريق الجنة', en: 'Path to Paradise' },
  { number: 23, title: 'جوامع الخير', en: 'Comprehensive Goodness' },
  { number: 24, title: 'تحريم الظلم', en: 'Prohibition of Oppression' },
  { number: 25, title: 'فضل الصدقة', en: 'Virtue of Charity' },
  { number: 26, title: 'أبواب الصدقة', en: 'Doors of Charity' },
  { number: 27, title: 'البر وحسن الخلق', en: 'Righteousness and Character' },
  { number: 28, title: 'لزوم السنة', en: 'Adhering to the Sunnah' },
  { number: 29, title: 'أبواب الخير', en: 'Means of Goodness' },
  { number: 30, title: 'الوقوف عند حدود الله', en: 'Limits of Allah' },
  { number: 31, title: 'الزهد في الدنيا', en: 'Asceticism' },
  { number: 32, title: 'لا ضرر ولا ضرار', en: 'No Harming' },
  { number: 33, title: 'البينة على المدعي', en: 'Burden of Proof' },
  { number: 34, title: 'تغيير المنكر', en: 'Changing Evil' },
  { number: 35, title: 'أخوة الإسلام', en: 'Islamic Brotherhood' },
  { number: 36, title: 'قضاء حوائج المسلمين', en: 'Relieving Distress' },
  { number: 37, title: 'فضل الله ورحمته', en: 'Allah\'s Grace' },
  { number: 38, title: 'التقرب إلى الله', en: 'Nearness to Allah' },
  { number: 39, title: 'التجاوز عن الخطأ والنسيان', en: 'Forgiveness for Mistakes' },
  { number: 40, title: 'كن في الدنيا كأنك غريب', en: 'Stranger in This World' },
  { number: 41, title: 'اتباع النبي ﷺ', en: 'Following the Prophet' },
  { number: 42, title: 'سعة مغفرة الله', en: 'Vastness of Forgiveness' }
];

const NawawiHadith: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selectedHadith, setSelectedHadith] = useState<any | null>(null);
  const [loadingContent, setLoadingContent] = useState(false);
  const [hadithContent, setHadithContent] = useState<any>(null);

  const handleSelectHadith = async (item: any) => {
    setSelectedHadith(item);
    setLoadingContent(true);
    setHadithContent(null);
    
    try {
      const { expandLibraryItem } = await import('../services/geminiService');
      const title = `الحديث رقم ${item.number} من الأربعون النووية: ${item.title}`;
      const prompt = `Provide the full Arabic text of Nawawi Hadith number ${item.number} ("${item.title}"), followed by a comprehensive explanation, lessons learned, and spiritual context. Language: ${lang}.`;
      
      const data = await expandLibraryItem(title, prompt, lang);
      if (data) {
        setHadithContent(data);
      }
    } catch (error) {
      console.error("AI fetch failed", error);
    } finally {
      setLoadingContent(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      <section className="text-center py-6">
        <h2 className="text-4xl font-black font-arabic text-emerald-900 dark:text-emerald-400 mb-2">
          {lang === Language.AR ? 'الأربعون النووية' : 'The Forty Nawawi'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          {lang === Language.AR ? 'أربعون حديثاً جمعها الإمام النووي' : 'Forty hadiths collected by Imam al-Nawawi'}
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {NAWAWI_TITLES.map((hadith) => (
          <button
            key={hadith.number}
            onClick={() => handleSelectHadith(hadith)}
            className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-right flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-black">
                {hadith.number}
              </span>
              <h3 className="text-xl font-black font-arabic text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 transition-colors">
                {lang === Language.AR ? hadith.title : hadith.en}
              </h3>
            </div>
            <svg className={`w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-colors ${lang === Language.AR ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        ))}
      </div>

      {selectedHadith && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md" onClick={() => setSelectedHadith(null)}></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[3rem] shadow-2xl animate-in zoom-in-95 duration-300 border border-slate-200/50 dark:border-slate-800">
            <div className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-10 py-8 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-2xl font-black font-arabic text-emerald-900 dark:text-emerald-400">
                {lang === Language.AR ? selectedHadith.title : selectedHadith.en}
              </h3>
              <button onClick={() => setSelectedHadith(null)} className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10">
              {loadingContent ? (
                <div className="space-y-8 animate-pulse">
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-3/4"></div>
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-full"></div>
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-5/6"></div>
                  <p className="text-center text-emerald-600/40 font-black text-xs uppercase tracking-[0.3em] pt-4">
                    {lang === Language.AR ? 'نور يستحضر الحديث...' : 'Noor is recalling the hadith...'}
                  </p>
                </div>
              ) : hadithContent && (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-700">
                    <p className="text-2xl font-arabic leading-[2.2] text-slate-800 dark:text-slate-100 text-center">
                      {hadithContent.fullContent}
                    </p>
                  </div>
                  
                  <div className="space-y-6">
                    <h4 className="text-amber-600 dark:text-amber-400 font-black uppercase text-xs tracking-[0.3em]">
                      {lang === Language.AR ? 'الدروس والعبر' : 'LESSONS & WISDOM'}
                    </h4>
                    <ul className="space-y-4">
                      {hadithContent.lessons.map((lesson: string, idx: number) => (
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
                      {hadithContent.spiritualContext}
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

export default NawawiHadith;
