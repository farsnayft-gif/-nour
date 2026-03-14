
import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Language, Ayah } from '../types';

const SurahReader: React.FC<{ lang: Language }> = ({ lang }) => {
  const { id } = useParams();
  const [surahData, setSurahData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetch(`https://api.alquran.cloud/v1/surah/${id}/ar.alafasy`)
      .then(res => res.json())
      .then(data => {
        if (data.data && data.data.ayahs && data.data.ayahs.length > 0 && !data.data.ayahs[0].audio) {
          console.warn("Selected edition might not contain audio. Falling back to a known audio edition.");
          // If no audio, we might want to fetch an audio edition separately or alert user
        }
        setSurahData(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Surah details fetch failed", err);
        setLoading(false);
      });
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, [id]);

  const playAudio = async (url: string, index: number) => {
    if (!url) {
      console.error("Audio URL is missing for ayah index:", index);
      setError(lang === Language.AR ? "عذراً، رابط الملف الصوتي غير متوفر لهذه الآية." : "Sorry, audio link is not available for this verse.");
      return;
    }

    if (playingAyah === index) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
      setPlayingAyah(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current.load();
    }

    const audio = new Audio();
    // Ensure URL is https to avoid mixed content issues
    const secureUrl = (url || '').replace(/^http:/, 'https:');
    audio.src = secureUrl;
    audio.preload = "auto";
    audioRef.current = audio;
    setPlayingAyah(index);

    try {
      audio.onerror = (e) => {
        console.error("Ayah Audio Error for URL:", secureUrl, e);
        setError(lang === Language.AR ? "عذراً، فشل تحميل الملف الصوتي. يرجى المحاولة لاحقاً." : "Sorry, failed to load audio. Please try again later.");
        setPlayingAyah(null);
      };

      await audio.play();
      setError(null); // Clear error on successful play
      audio.onended = () => {
        setPlayingAyah(null);
        // Autoplay next ayah if available
        if (index + 1 < surahData.ayahs.length) {
          playAudio(surahData.ayahs[index + 1].audio, index + 1);
        }
      };
    } catch (error: any) {
      if (error.name !== 'AbortError') {
        console.error("Quran audio error:", error);
        setPlayingAyah(null);
      }
    }
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div></div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold font-arabic">{surahData.name}</h2>
          <p className="text-sm text-slate-500">{surahData.englishName} — {surahData.englishNameTranslation}</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-2xl text-red-600 dark:text-red-400 text-sm font-bold animate-in slide-in-from-top-2">
          {error}
        </div>
      )}

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-700 text-center">
        {surahData.number !== 1 && surahData.number !== 9 && (
          <p className="text-3xl font-arabic mb-10 text-emerald-800 dark:text-emerald-400">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        )}
        
        <div className="space-y-12">
          {surahData.ayahs.map((ayah: Ayah, idx: number) => (
            <div key={ayah.number} className={`relative group p-6 rounded-3xl transition-all duration-300 ${playingAyah === idx ? 'bg-emerald-50 dark:bg-emerald-900/20 ring-1 ring-emerald-500' : 'hover:bg-slate-50 dark:hover:bg-slate-700/30'}`}>
              <div className="flex flex-col items-center">
                <p className="text-3xl leading-[2.8] text-right font-arabic mb-6 text-slate-800 dark:text-slate-100 quran-text select-text">
                  {ayah.text}
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-emerald-300 dark:border-emerald-700 text-sm font-bold mx-3 align-middle text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30">
                    {ayah.numberInSurah}
                  </span>
                </p>
                <div className="flex gap-4">
                   <button 
                     onClick={() => playAudio(ayah.audio, idx)}
                     className={`p-4 rounded-full transition-all shadow-lg active:scale-90 ${playingAyah === idx ? 'bg-red-500 text-white animate-pulse' : 'bg-emerald-600 text-white hover:bg-emerald-700'}`}
                   >
                     {playingAyah === idx ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                     ) : (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                     )}
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SurahReader;
