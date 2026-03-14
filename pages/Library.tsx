import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Language } from '../types';
import { expandLibraryItem } from '../services/geminiService';

interface LibraryItem {
  id: string;
  title: string;
  content: string;
  category: 'seerah' | 'prophets' | 'hadith';
}

interface ExpandedContent {
  fullContent: string;
  lessons: string[];
  spiritualContext: string;
}

const LIBRARY_DATA: LibraryItem[] = [
  // Seerah
  {
    id: 's1',
    category: 'seerah',
    title: 'السيرة النبوية: من الميلاد إلى البعثة',
    content: 'تبدأ السيرة النبوية بمولد النبي محمد ﷺ في مكة المكرمة في عام الفيل. نشأ يتيماً في كفالة جده عبد المطلب ثم عمه أبي طالب. عُرف بالصدق والأمانة، وتزوج من السيدة خديجة رضي الله عنها، وكان يتعبد في غار حراء حتى نزل عليه الوحي وهو في سن الأربعين.'
  },
  {
    id: 's2',
    category: 'seerah',
    title: 'السيرة النبوية: العهد المكي والدعوة',
    content: 'استمرت الدعوة في مكة ثلاث عشرة سنة، بدأت سراً ثم جُهر بها. واجه المسلمون الأوائل صنوف العذاب، مما أدى للهجرة إلى الحبشة، ثم كانت رحلة الإسراء والمعراج، وانتهى العهد المكي بالهجرة المباركة إلى المدينة المنورة.'
  },
  {
    id: 's3',
    category: 'seerah',
    title: 'السيرة النبوية: العهد المدني والفتوحات',
    content: 'في المدينة المنورة، بنى النبي ﷺ المسجد النبوي وآخى بين المهاجرين والأنصار. شهد هذا العهد الغزوات الكبرى مثل بدر وأحد والخندق، وانتهى بفتح مكة ودخول الناس في دين الله أفواجاً، ثم حجة الوداع ووفاته ﷺ.'
  }
];

const Library: React.FC<{ lang: Language }> = ({ lang }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'seerah' | 'prophets' | 'hadith'>('seerah');
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);
  const [expandedContent, setExpandedContent] = useState<ExpandedContent | null>(null);
  const [loadingExpansion, setLoadingExpansion] = useState(false);

  const filteredData = LIBRARY_DATA.filter(item => item.category === activeTab);

  const handleReadMore = async (item: LibraryItem) => {
    setSelectedItem(item);
    setLoadingExpansion(true);
    setExpandedContent(null);
    
    const data = await expandLibraryItem(item.title, item.content, lang);
    if (data) {
      setExpandedContent(data);
    }
    setLoadingExpansion(false);
  };

  const tabs = [
    { id: 'seerah', label: lang === Language.AR ? 'السيرة النبوية' : 'Seerah' },
    { id: 'prophets', label: lang === Language.AR ? 'قصص الأنبياء' : 'Prophets' },
    { id: 'hadith', label: lang === Language.AR ? 'الأحاديث النووية' : 'Hadith' },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      {/* Header Section */}
      <section className="text-center py-6">
        <h2 className="text-4xl font-black font-arabic text-emerald-900 dark:text-emerald-400 mb-2">
          {lang === Language.AR ? 'المكتبة الإسلامية' : 'Islamic Library'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          {lang === Language.AR ? 'سير وقصص وأحاديث عطرة' : 'Fragrant biographies, stories, and hadiths'}
        </p>
      </section>

      {/* Featured Collections */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <button 
          onClick={() => navigate('/prophets')}
          className="relative overflow-hidden group p-8 rounded-[2.5rem] bg-gradient-to-br from-emerald-600 to-teal-700 text-white text-right shadow-xl shadow-emerald-500/20 active:scale-95 transition-all"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-black font-arabic mb-2">{lang === Language.AR ? 'جميع قصص الأنبياء' : 'All Prophet Stories'}</h3>
            <p className="text-emerald-100/80 text-sm">{lang === Language.AR ? 'استكشف حياة ٢٥ نبياً' : 'Explore the lives of 25 prophets'}</p>
          </div>
          <div className="absolute -left-4 -bottom-4 opacity-20 group-hover:scale-110 transition-transform duration-500">
             <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          </div>
        </button>

        <button 
          onClick={() => navigate('/nawawi')}
          className="relative overflow-hidden group p-8 rounded-[2.5rem] bg-gradient-to-br from-amber-600 to-orange-700 text-white text-right shadow-xl shadow-amber-500/20 active:scale-95 transition-all"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-black font-arabic mb-2">{lang === Language.AR ? 'الأربعون النووية' : 'The Forty Nawawi'}</h3>
            <p className="text-amber-100/80 text-sm">{lang === Language.AR ? '٤٢ حديثاً جامعاً' : '42 comprehensive hadiths'}</p>
          </div>
          <div className="absolute -left-4 -bottom-4 opacity-20 group-hover:scale-110 transition-transform duration-500">
             <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
          </div>
        </button>
      </div>

      <div className="space-y-8">
        <h3 className="text-xl font-black font-arabic text-slate-800 dark:text-slate-100 px-2">
          {lang === Language.AR ? 'مختارات من السيرة' : 'Seerah Highlights'}
        </h3>
        
        {/* Content List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredData.map((item) => (
            <div 
              key={item.id}
              className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-xl transition-all group"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform">
                  <svg className="w-7 h-7 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-black font-arabic text-slate-800 dark:text-slate-100 mb-4 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-lg font-arabic leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                    {item.content}
                  </p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700/50 flex justify-end">
                <button 
                  onClick={() => handleReadMore(item)}
                  className="text-emerald-600 dark:text-emerald-400 font-black text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all active:scale-90"
                >
                  {lang === Language.AR ? 'اقرأ المزيد' : 'Read More'}
                  <svg className={`w-4 h-4 ${lang === Language.AR ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reading Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10">
          <div 
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setSelectedItem(null)}
          ></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[3rem] shadow-2xl animate-in zoom-in-95 duration-300 border border-slate-200/50 dark:border-slate-800">
            <div className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-10 py-8 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-3xl font-black font-arabic text-emerald-900 dark:text-emerald-400">{selectedItem.title}</h3>
              <button 
                onClick={() => setSelectedItem(null)}
                className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-10 space-y-10">
              <div className="space-y-6">
                <p className="text-2xl font-arabic leading-[2] text-slate-800 dark:text-slate-100">
                  {selectedItem.content}
                </p>
                
                {loadingExpansion ? (
                  <div className="space-y-6 animate-pulse pt-10 border-t border-slate-100 dark:border-slate-800">
                    <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-3/4"></div>
                    <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-full"></div>
                    <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-5/6"></div>
                    <p className="text-center text-emerald-600/40 font-black text-xs uppercase tracking-[0.3em] pt-4">
                      {lang === Language.AR ? 'نور يتأمل في القصة...' : 'Noor is reflecting on the story...'}
                    </p>
                  </div>
                ) : expandedContent && (
                  <div className="space-y-10 pt-10 border-t border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="space-y-6">
                      <h4 className="text-emerald-700 dark:text-emerald-400 font-black uppercase text-xs tracking-[0.3em]">
                        {lang === Language.AR ? 'التفاصيل الكاملة' : 'FULL DETAILS'}
                      </h4>
                      <p className="text-xl font-arabic leading-[1.8] text-slate-600 dark:text-slate-300">
                        {expandedContent.fullContent}
                      </p>
                    </div>

                    <div className="space-y-6">
                      <h4 className="text-amber-600 dark:text-amber-400 font-black uppercase text-xs tracking-[0.3em]">
                        {lang === Language.AR ? 'الدروس والعبر' : 'LESSONS & WISDOM'}
                      </h4>
                      <ul className="space-y-4">
                        {expandedContent.lessons.map((lesson, idx) => (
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
                        {expandedContent.spiritualContext}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State / AI Suggestion */}
      <div className="bg-emerald-900/5 dark:bg-emerald-400/5 p-10 rounded-[3rem] border border-dashed border-emerald-200 dark:border-emerald-800/50 text-center">
        <p className="text-emerald-800 dark:text-emerald-300 font-bold mb-4">
          {lang === Language.AR ? 'هل تريد البحث عن قصة محددة؟' : 'Looking for a specific story?'}
        </p>
        <button className="px-8 py-3 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-lg shadow-emerald-500/20 active:scale-95 transition-all">
          {lang === Language.AR ? 'اسأل نور (AI)' : 'Ask Noor (AI)'}
        </button>
      </div>
    </div>
  );
};

export default Library;
