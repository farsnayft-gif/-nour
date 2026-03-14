
import React, { useState } from 'react';
import { Language } from '../types';

const ADHKAR_DATA: Record<string, { title_ar: string, title_en: string, items: { text: string, count: number, reward_ar: string, reward_en: string }[] }> = {
  morning: {
    title_ar: 'أذكار الصباح',
    title_en: 'Morning Adhkar',
    items: [
      {
        text: 'أَصْبَحْنَا وَأَصْبَحَ المُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        count: 1,
        reward_ar: 'من قاله حين يصبح أجير من الجن حتى يمسي',
        reward_en: 'Protection from Jinn until evening'
      },
      {
        text: 'اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إلاَّ أَنْتَ',
        count: 1,
        reward_ar: 'سيد الاستغفار: من قاله موقناً به فمات من يومه دخل الجنة',
        reward_en: 'The Master of Forgiveness: Guarantee of Paradise if died that day'
      },
      {
        text: 'بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
        count: 3,
        reward_ar: 'لم يضره من الله شيء',
        reward_en: 'Nothing will harm him'
      },
      {
        text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
        count: 1,
        reward_ar: 'من أذكار الاستعانة بالله',
        reward_en: 'Seeking help through Allah\'s Mercy'
      }
    ]
  },
  evening: {
    title_ar: 'أذكار المساء',
    title_en: 'Evening Adhkar',
    items: [
      {
        text: 'أَمْسَيْنَا وَأَمْسَى المُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ',
        count: 1,
        reward_ar: 'من قاله حين يمسي أجير من الجن حتى يصبح',
        reward_en: 'Protection from Jinn until morning'
      },
      {
        text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
        count: 3,
        reward_ar: 'لم تضره حمة لو لدغته في تلك الليلة',
        reward_en: 'Protection from all creation\'s harm'
      }
    ]
  },
  after_prayer: {
    title_ar: 'أذكار بعد الصلاة',
    title_en: 'After Prayer',
    items: [
      {
        text: 'أَسْتَغْفِرُ اللَّهَ (ثَلاثاً) .. اللَّهُمَّ أَنْتَ السَّلامُ وَمِنْكَ السَّلامُ، تَبَارَكْتَ يَا ذَا الْجَلالِ وَالإِكْرَامِ',
        count: 1,
        reward_ar: 'تقال مباشرة بعد السلام',
        reward_en: 'Said immediately after Taslim'
      },
      {
        text: 'سُبْحَانَ اللَّهِ (33) .. الْحَمْدُ لِلَّهِ (33) .. اللَّهُ أَكْبَرُ (33)',
        count: 1,
        reward_ar: 'غفرت خطاياه وإن كانت مثل زبد البحر',
        reward_en: 'Sins forgiven even if like the foam of the sea'
      }
    ]
  },
  sleep: {
    title_ar: 'أذكار النوم',
    title_en: 'Sleep Adhkar',
    items: [
      {
        text: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا، بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
        count: 1,
        reward_ar: 'للحفظ أثناء النوم',
        reward_en: 'For protection during sleep'
      },
      {
        text: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
        count: 3,
        reward_ar: 'يقال عند وضع اليد تحت الخد الأيمن',
        reward_en: 'Seeking protection from the Day of Resurrection'
      }
    ]
  }
};

const Adhkar: React.FC<{ lang: Language }> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'adhkar' | 'tasbeeh'>('adhkar');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [tasbeehCount, setTasbeehCount] = useState(0);
  const [dhikrCounts, setDhikrCounts] = useState<Record<number, number>>({});

  const incrementTasbeeh = () => {
    setTasbeehCount(c => c + 1);
    if ('vibrate' in navigator) navigator.vibrate(15);
  };

  const handleDhikrClick = (index: number, max: number) => {
    const current = dhikrCounts[index] || 0;
    if (current < max) {
      setDhikrCounts(prev => ({ ...prev, [index]: current + 1 }));
      if ('vibrate' in navigator) navigator.vibrate(10);
    }
  };

  const ADHKAR_CATEGORIES = [
    { id: 'morning', label: 'أذكار الصباح', label_en: 'Morning', icon: '☀️', color: 'bg-amber-50 text-amber-600' },
    { id: 'evening', label: 'أذكار المساء', label_en: 'Evening', icon: '🌙', color: 'bg-indigo-50 text-indigo-600' },
    { id: 'after_prayer', label: 'أذكار بعد الصلاة', label_en: 'Prayer', icon: '📿', color: 'bg-emerald-50 text-emerald-600' },
    { id: 'sleep', label: 'أذكار النوم', label_en: 'Sleep', icon: '😴', color: 'bg-slate-100 text-slate-600' },
  ];

  if (selectedCategory && activeTab === 'adhkar') {
    const category = ADHKAR_DATA[selectedCategory];
    return (
      <div className="space-y-6 animate-in slide-in-from-left duration-500 pb-20">
        <header className="flex items-center justify-between mb-8">
          <button 
            onClick={() => { setSelectedCategory(null); setDhikrCounts({}); }}
            className="p-3 rounded-2xl bg-white dark:bg-slate-800 shadow-sm text-emerald-600"
          >
            <svg className={`w-6 h-6 ${lang === Language.AR ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <h2 className="text-2xl font-black font-arabic">{lang === Language.AR ? category.title_ar : category.title_en}</h2>
          <div className="w-10"></div>
        </header>

        <div className="space-y-4">
          {category.items.map((item, idx) => {
            const current = dhikrCounts[idx] || 0;
            const isFinished = current >= item.count;
            return (
              <button
                key={idx}
                disabled={isFinished}
                onClick={() => handleDhikrClick(idx, item.count)}
                className={`w-full text-right p-8 rounded-[2.5rem] border transition-all duration-500 relative overflow-hidden active:scale-[0.98] ${
                  isFinished 
                  ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800/50 opacity-60' 
                  : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md'
                }`}
              >
                <p className="text-2xl font-arabic leading-[1.8] mb-6 text-slate-800 dark:text-slate-100 font-bold">{item.text}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600/60 dark:text-emerald-400/60">
                    {lang === Language.AR ? item.reward_ar : item.reward_en}
                  </span>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl tabular-nums transition-colors ${isFinished ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-400'}`}>
                    {isFinished ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    ) : (
                      item.count - current
                    )}
                  </div>
                </div>
                {/* Progress bar at the bottom of card */}
                {!isFinished && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100 dark:bg-slate-700">
                    <div 
                      className="h-full bg-emerald-500 transition-all duration-300" 
                      style={{ width: `${(current / item.count) * 100}%` }}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex p-1.5 bg-slate-100/50 dark:bg-slate-800/50 rounded-3xl border border-slate-200/50 dark:border-slate-700/50">
        <button 
          onClick={() => setActiveTab('adhkar')}
          className={`flex-1 py-4 px-6 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'adhkar' ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-sm' : 'text-slate-400'}`}
        >
          {lang === Language.AR ? 'الأذكار' : 'Adhkar'}
        </button>
        <button 
          onClick={() => setActiveTab('tasbeeh')}
          className={`flex-1 py-4 px-6 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'tasbeeh' ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-sm' : 'text-slate-400'}`}
        >
          {lang === Language.AR ? 'المسبحة' : 'Tasbeeh'}
        </button>
      </div>

      {activeTab === 'adhkar' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ADHKAR_CATEGORIES.map(cat => (
            <button 
              key={cat.id} 
              onClick={() => setSelectedCategory(cat.id)}
              className="flex items-center gap-6 p-8 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 hover:border-emerald-500 transition-all shadow-sm group active:scale-[0.98]"
            >
              <span className={`text-4xl w-20 h-20 flex items-center justify-center rounded-3xl ${cat.color} group-hover:scale-110 transition-transform shadow-inner`}>{cat.icon}</span>
              <div className="flex-1 text-right">
                <h4 className="text-2xl font-black font-arabic text-slate-800 dark:text-slate-100">{lang === Language.AR ? cat.label : cat.label_en}</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">{lang === Language.AR ? 'مجموعة أذكار مأثورة' : 'Daily prophetic supplications'}</p>
              </div>
              <svg className={`w-6 h-6 text-slate-300 group-hover:text-emerald-500 transition-colors ${lang === Language.AR ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 animate-in zoom-in duration-500">
           <div className="relative w-80 h-80 mb-16">
             <svg className="w-full h-full transform -rotate-90 filter drop-shadow-2xl">
               <circle cx="160" cy="160" r="145" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100 dark:text-slate-800/50" />
               <circle 
                 cx="160" 
                 cy="160" 
                 r="145" 
                 stroke="currentColor" 
                 strokeWidth="12" 
                 fill="transparent" 
                 strokeDasharray={911}
                 strokeDashoffset={911 - (911 * (tasbeehCount % 33)) / 33}
                 className="text-emerald-500 transition-all duration-300 stroke-round drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" 
               />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
               <span className="text-8xl font-black tracking-tighter text-emerald-900 dark:text-emerald-400 tabular-nums">{tasbeehCount}</span>
               <span className="text-sm font-black text-slate-300 dark:text-slate-600 mt-4 tracking-widest uppercase">/ {Math.ceil((tasbeehCount + 1) / 33) * 33}</span>
             </div>
           </div>

           <div className="flex gap-5 w-full max-w-sm">
             <button 
                onClick={() => setTasbeehCount(0)}
                className="flex-1 py-5 bg-slate-100 dark:bg-slate-800 rounded-3xl font-black text-xs uppercase tracking-[0.2em] text-slate-500 active:scale-95 transition-all"
             >
               {lang === Language.AR ? 'تصفير' : 'Reset'}
             </button>
             <button 
                onClick={incrementTasbeeh}
                className="flex-[2] py-10 bg-emerald-600 text-white rounded-[2.5rem] font-black text-3xl shadow-2xl shadow-emerald-600/40 active:scale-[0.85] transition-all flex flex-col items-center gap-3 relative overflow-hidden group"
              >
               <span className="relative z-10 font-arabic">{lang === Language.AR ? 'سبّح' : 'TAP'}</span>
               <span className="text-[10px] font-bold opacity-40 uppercase tracking-[0.3em] relative z-10">{tasbeehCount % 33 === 0 && tasbeehCount !== 0 ? 'Allahu Akbar' : 'SubhanAllah'}</span>
               <div className="absolute inset-0 bg-white/10 opacity-0 group-active:opacity-100 transition-opacity"></div>
             </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default Adhkar;
