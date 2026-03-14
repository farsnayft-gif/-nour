
import React, { useState, useEffect } from 'react';
import { Language } from '../types';

const Qibla: React.FC<{ lang: Language }> = ({ lang }) => {
  const [qiblaDir, setQiblaDir] = useState<number>(0);
  const [heading, setHeading] = useState<number>(0);
  const [location, setLocation] = useState<{lat: number, lon: number} | null>(null);
  const [permissionGranted, setPermissionGranted] = useState<boolean>(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      setLocation({ lat, lon });
      
      const kaabaLat = 21.4225 * Math.PI / 180;
      const kaabaLon = 39.8262 * Math.PI / 180;
      const myLat = lat * Math.PI / 180;
      const myLon = lon * Math.PI / 180;
      
      const y = Math.sin(kaabaLon - myLon);
      const x = Math.cos(myLat) * Math.tan(kaabaLat) - Math.sin(myLat) * Math.cos(kaabaLon - myLon);
      let qibla = Math.atan2(y, x) * 180 / Math.PI;
      setQiblaDir(qibla);
    });

    const handleOrientation = (event: DeviceOrientationEvent) => {
      // @ts-ignore
      let h = event.webkitCompassHeading || (360 - event.alpha!);
      setHeading(h);
    };

    if (window.DeviceOrientationEvent) {
       window.addEventListener('deviceorientation', handleOrientation, true);
    }

    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  const requestPermission = () => {
    // @ts-ignore
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      // @ts-ignore
      DeviceOrientationEvent.requestPermission()
        .then((permissionState: string) => {
          if (permissionState === 'granted') {
            setPermissionGranted(true);
          }
        })
        .catch(console.error);
    } else {
      setPermissionGranted(true);
    }
  };

  const isPointedAtQibla = Math.abs((heading + qiblaDir) % 360) < 5 || Math.abs((heading + qiblaDir) % 360) > 355;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 h-[80vh] flex flex-col items-center">
      <header className="w-full mb-8">
        <h2 className="text-2xl font-bold font-arabic">{lang === Language.AR ? 'اتجاه القبلة' : 'Qibla Direction'}</h2>
      </header>

      {!permissionGranted ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <svg className="w-20 h-20 text-emerald-600 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.312-2.823.87-4.045m10.141 12.007c.394 1.343.593 2.76.593 4.223 0 .428.02.852.059 1.27l.01.1c.012.112.015.226.015.337" /></svg>
          <h3 className="text-xl font-bold mb-2">{lang === Language.AR ? 'تفعيل البوصلة' : 'Enable Compass'}</h3>
          <p className="text-slate-500 mb-8 text-sm">{lang === Language.AR ? 'نحتاج للوصول إلى مستشعرات الحركة لتحديد اتجاه الكعبة بدقة' : 'We need access to motion sensors to determine Qibla direction accurately'}</p>
          <button 
            onClick={requestPermission}
            className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-600/30 active:scale-95 transition-transform"
          >
            {lang === Language.AR ? 'سماح بالوصول' : 'Grant Access'}
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center w-full">
           <div className={`relative w-72 h-72 transition-all duration-300 ${isPointedAtQibla ? 'scale-110' : ''}`}>
              <div 
                className="absolute inset-0 rounded-full border-8 border-slate-100 dark:border-slate-800 shadow-inner"
                style={{ transform: `rotate(${-heading}deg)` }}
              >
                 <div className="absolute top-2 left-1/2 -translate-x-1/2 text-red-500 font-bold">N</div>
                 <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-slate-400 font-bold">S</div>
                 <div className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 font-bold">W</div>
                 <div className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 font-bold">E</div>
                 
                 <div 
                   className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                   style={{ transform: `rotate(${qiblaDir}deg) translate(0, -140px)` }}
                 >
                    <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-slate-900">
                       <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
                    </div>
                 </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className={`w-1 h-32 bg-emerald-600 rounded-full transition-all ${isPointedAtQibla ? 'shadow-[0_0_20px_rgba(5,150,105,0.8)]' : ''}`}></div>
                 <div className="w-4 h-4 bg-emerald-600 rounded-full border-2 border-white dark:border-slate-900 z-10"></div>
              </div>
           </div>

           <div className="mt-12 text-center">
              <p className={`text-2xl font-bold font-arabic transition-all ${isPointedAtQibla ? 'text-emerald-600 scale-125' : 'text-slate-400'}`}>
                {isPointedAtQibla ? (lang === Language.AR ? 'أنت في اتجاه القبلة!' : 'Pointing at Qibla!') : (lang === Language.AR ? 'دور بجهازك للوصول للقبلة' : 'Rotate your device')}
              </p>
              <p className="text-xs text-slate-400 mt-2 uppercase tracking-widest">{Math.round(heading)}° {lang === Language.AR ? 'درجة' : 'Degrees'}</p>
           </div>
        </div>
      )}
    </div>
  );
};

export default Qibla;
