
import React, { useState, useEffect, useRef } from 'react';
import { Language, Surah, Ayah } from '../types';

// دالة لتنظيف النص العربي من التشكيل للمقارنة
const cleanText = (text: string) => {
  return text
    .replace(/[\u064B-\u0652]/g, "") // إزالة التشكيل
    .replace(/[إأآا]/g, "ا")       // توحيد الألفات
    .replace(/ة/g, "ه")            // توحيد الهاء والتاء المربوطة
    .trim();
};

const Memorize: React.FC<{ lang: Language }> = ({ lang }) => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<number | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'selection' | 'hiding'>('selection');
  const [revealedAyahs, setRevealedAyahs] = useState<Set<number>>(new Set());
  
  // حالات التسميع الصوتي
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState<{status: 'success' | 'error' | 'idle', msg: string}>({status: 'idle', msg: ""});
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/surah')
      .then(res => res.json())
      .then(data => setSurahs(data.data))
      .catch(err => console.error("Surah list fetch failed", err));

    // إعداد محرك التعرف على الكلام
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'ar-SA';

      recognitionRef.current.onresult = (event: any) => {
        const currentTranscript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join("");
        setTranscript(currentTranscript);
        checkRecitation(currentTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech Recognition Error", event.error);
        setIsListening(false);
      };
    }
  }, []);

  const startMemorizing = async (id: number) => {
    setLoading(true);
    setSelectedSurah(id);
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${id}`);
      const data = await res.json();
      setAyahs(data.data.ayahs);
      setMode('hiding');
      setRevealedAyahs(new Set());
    } catch (err) {
      console.error("Surah detail fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setTranscript("");
    } else {
      setTranscript("");
      setFeedback({status: 'idle', msg: ""});
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const checkRecitation = (spokenText: string) => {
    // نحدد الآية القادمة المطلوب تسميعها
    const nextAyahIdx = ayahs.findIndex((_, i) => !revealedAyahs.has(i));
    if (nextAyahIdx === -1) return;

    const targetAyah = ayahs[nextAyahIdx].text;
    const cleanedTarget = cleanText(targetAyah);
    const cleanedSpoken = cleanText(spokenText);

    // التحقق مما إذا كان النص المنطوق يحتوي على جزء كافٍ من الآية
    if (cleanedSpoken.includes(cleanedTarget) || cleanedTarget.includes(cleanedSpoken) && cleanedSpoken.length > 5) {
      if (cleanedSpoken.length >= cleanedTarget.length * 0.8) {
        setRevealedAyahs(prev => new Set([...Array.from(prev), nextAyahIdx]));
        setFeedback({status: 'success', msg: lang === Language.AR ? "أحسنت! استمر.." : "Excellent! Keep going.."});
        setTranscript(""); // تصفير النص للآية القادمة
      }
    } else if (cleanedSpoken.length > cleanedTarget.length + 10) {
      setFeedback({status: 'error', msg: lang === Language.AR ? "خطأ في التسميع، حاول مجدداً" : "Error in recitation, try again"});
    }
  };

  if (mode === 'selection') {
    return (
      <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
        <header className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold font-arabic">{lang === Language.AR ? 'المُحفّظ الصوتي' : 'Voice Memorizer'}</h2>
          <p className="text-slate-500 text-sm">{lang === Language.AR ? 'سمّع بصوتك وسيقوم التطبيق بتصحيح تلاوتك آلياً' : 'Recite with your voice and the app will auto-correct you'}</p>
        </header>

        <div className="grid grid-cols-1 gap-3">
          {surahs.map(s => (
            <button 
              key={s.number}
              onClick={() => startMemorizing(s.number)}
              className="flex items-center justify-between p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all shadow-sm group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-lg flex items-center justify-center font-bold">
                  {s.number}
                </div>
                <div className="text-right">
                  <h4 className="font-bold font-arabic text-lg">{s.name}</h4>
                  <p className="text-xs text-slate-400">{s.numberOfAyahs} {lang === Language.AR ? 'آية' : 'Ayahs'}</p>
                </div>
              </div>
              <svg className={`w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-colors ${lang === Language.AR ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-32">
      <header className="sticky top-16 z-40 bg-slate-50/95 dark:bg-slate-900/95 backdrop-blur py-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 mb-4 px-2">
        <button 
          onClick={() => {
            recognitionRef.current?.stop();
            setMode('selection');
          }}
          className="flex items-center gap-2 text-emerald-600 font-bold text-sm"
        >
          <svg className={`w-5 h-5 ${lang === Language.AR ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          {lang === Language.AR ? 'إلغاء' : 'Cancel'}
        </button>
        <div className="text-center">
          <h3 className="font-bold font-arabic text-xl">{surahs.find(s => s.number === selectedSurah)?.name}</h3>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">{revealedAyahs.size} / {ayahs.length} {lang === Language.AR ? 'آية محفظة' : 'Ayahs'}</p>
        </div>
        <div className="w-10"></div>
      </header>

      {loading ? (
        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div></div>
      ) : (
        <div className="space-y-4">
          {/* لوحة تحكم التسميع */}
          <div className="fixed bottom-20 left-4 right-4 z-50 flex flex-col items-center gap-4">
            {isListening && (
              <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-emerald-100 dark:border-emerald-900 w-full max-w-md animate-in slide-in-from-bottom-2">
                <div className="flex items-center gap-3 mb-2">
                   <span className="flex h-3 w-3 rounded-full bg-red-500 animate-pulse"></span>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{lang === Language.AR ? 'جاري الاستماع...' : 'Listening...'}</p>
                </div>
                <p className="text-lg font-arabic text-slate-700 dark:text-slate-200 text-center min-h-[1.5rem] italic">
                  {transcript || (lang === Language.AR ? "ابدأ القراءة الآن..." : "Start reciting now...")}
                </p>
                {feedback.msg && (
                  <p className={`text-center text-xs mt-2 font-bold ${feedback.status === 'success' ? 'text-emerald-600' : 'text-red-500'}`}>
                    {feedback.msg}
                  </p>
                )}
              </div>
            )}
            
            <button 
              onClick={toggleListening}
              className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-90 ${
                isListening ? 'bg-red-500 shadow-red-500/40 ring-4 ring-red-100 dark:ring-red-900/20' : 'bg-emerald-600 shadow-emerald-600/40'
              }`}
            >
              {isListening ? (
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 002 0V8a1 1 0 00-1-1zm4 0a1 1 0 00-1 1v4a1 1 0 002 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
              ) : (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
              )}
            </button>
          </div>

          <div className="space-y-4 px-2">
            {ayahs.map((ayah, idx) => (
              <div 
                key={ayah.number}
                className={`p-6 rounded-3xl border transition-all duration-700 relative overflow-hidden ${
                  revealedAyahs.has(idx) 
                  ? 'bg-white dark:bg-slate-800 border-emerald-500 shadow-lg scale-100 opacity-100' 
                  : 'bg-slate-100 dark:bg-slate-800/50 border-transparent opacity-50 scale-95 blur-sm'
                }`}
              >
                {/* تأثير النجاح */}
                {revealedAyahs.has(idx) && (
                  <div className="absolute top-0 right-0 p-2">
                    <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  </div>
                )}
                
                <div className="flex flex-col items-center gap-4">
                  <div className={`text-3xl font-arabic text-center leading-[2.2] transition-all duration-1000 ${
                    revealedAyahs.has(idx) ? 'blur-0' : 'blur-xl'
                  }`}>
                    {ayah.text}
                  </div>
                  <div className={`w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 text-[10px] font-bold flex items-center justify-center ${revealedAyahs.has(idx) ? 'text-emerald-500 border-emerald-500' : 'text-slate-400'}`}>
                    {ayah.numberInSurah}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Memorize;
