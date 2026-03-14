
export enum Language {
  AR = 'ar',
  EN = 'en'
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark'
}

export interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  audio: string;
  audioSecondary: string[];
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean;
}

export interface AdhkarItem {
  id: string;
  category: string;
  text: string;
  translation: string;
  repeat: number;
  count: number;
}
