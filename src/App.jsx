import React, { useEffect, useState } from 'react';
import {
  Bell,
  Heart,
  Shield,
  Activity,
  User,
  Phone,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  Navigation,
  Zap,
  Radio,
  ArrowLeft,
  Siren,
  Clock3,
  Ambulance,
  Home,
  ScanLine,
  Settings,
  Moon,
  Sun,
} from 'lucide-react';

const App = () => {
  const [view, setView] = useState('landing');
  const [isAlerting, setIsAlerting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [heartRate, setHeartRate] = useState(74);
  const [oxygen, setOxygen] = useState(97);
  const [theme, setTheme] = useState('dark');
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [eta, setEta] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate(prev => {
        const drift = Math.floor(Math.random() * 5) - 2;
        const next = emergencyActive ? prev + Math.floor(Math.random() * 4) : prev + drift;
        return Math.max(63, Math.min(emergencyActive ? 128 : 88, next));
      });
      setOxygen(prev => {
        const drift = Math.random() > 0.5 ? 0 : -1;
        const next = emergencyActive ? prev - drift - 1 : prev + drift;
        return Math.max(92, Math.min(99, next));
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [emergencyActive]);

  useEffect(() => {
    if (!emergencyActive) return;
    const interval = setInterval(() => {
      setEta(prev => Math.max(1, prev - 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [emergencyActive]);

  const dark = theme === 'dark';

  const triggerMedicationAlert = () => {
    setView('band-sim');
    setIsAlerting(true);
    setIsConfirmed(false);
  };

  const triggerSOS = () => {
    setEmergencyActive(true);
    setEta(4);
    setView('responder');
  };

  const handleConfirmMedication = () => {
    setIsAlerting(false);
    setIsConfirmed(true);
    setTimeout(() => {
      setView('dashboard');
      setIsConfirmed(false);
    }, 1500);
  };

  const shellBg = dark
    ? 'bg-[radial-gradient(circle_at_top,#1d4ed8_0%,#0b1220_42%,#060914_100%)] text-white'
    : 'bg-[radial-gradient(circle_at_top,#dbeafe_0%,#eff6ff_36%,#ffffff_100%)] text-slate-900';

  const phoneBody = dark
    ? 'bg-[#0a1020] border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.55)]'
    : 'bg-white border-slate-200 shadow-[0_30px_80px_rgba(15,23,42,0.18)]';

  const card = dark
    ? 'bg-white/8 border-white/10'
    : 'bg-white/85 border-slate-200';

  const subText = dark ? 'text-white/60' : 'text-slate-500';

  const PhoneShell = ({ children }) => (
    <div className={`mx-auto w-full max-w-[390px] rounded-[38px] border p-3 ${phoneBody}`}>
      <div className={`relative overflow-hidden rounded-[32px] min-h-[780px] ${shellBg}`}>
        <div className={`sticky top-0 z-30 px-4 pt-3 pb-2 backdrop-blur-xl ${dark ? 'bg-black/10' : 'bg-white/35'}`}>
          <div className="mx-auto mb-3 h-1.5 w-24 rounded-full bg-white/20" />
          <div className="flex items-center justify-between text-xs">
            <span className={subText}>9:41</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTheme(dark ? 'light' : 'dark')}
                className={`rounded-full p-2 ${dark ? 'bg-white/10' : 'bg-slate-100'}`}
              >
                {dark ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            </div>
          </div>
        </div>
        {children}
      </div>
    </div>
  );

  const AppHeader = ({ title, subtitle, onBack, danger = false }) => (
    <div className="px-4 pt-4" dir="rtl">
      <div className={`rounded-[24px] border p-4 backdrop-blur-xl ${danger ? 'bg-red-500/15 border-red-400/25' : card}`}>
        <div className="flex items-center justify-between gap-3">
          <button onClick={onBack} className={`rounded-full p-3 ${dark ? 'bg-black/20' : 'bg-slate-100'}`}>
            <ArrowLeft size={18} />
          </button>
          <div className="text-right">
            <div className="text-lg font-black">{title}</div>
            <div className={`text-xs ${subText}`}>{subtitle}</div>
          </div>
        </div>
      </div>
    </div>
  );

  const BottomNav = ({ active = 'home' }) => (
    <div className="sticky bottom-0 z-30 px-4 pb-4 pt-3">
      <div className={`grid grid-cols-4 items-center rounded-[26px] border p-2 backdrop-blur-2xl ${card}`}>
        {[
          ['home', <Home size={20} />, 'الرئيسية'],
          ['scan', <ScanLine size={20} />, 'الهوية'],
          ['alert', <Siren size={20} />, 'طوارئ'],
          ['settings', <Settings size={20} />, 'الإعدادات'],
        ].map(([key, icon, label]) => (
          <button
            key={key}
            onClick={() => {
              if (key === 'home') setView('dashboard');
              if (key === 'scan') setView('emergency-qr');
              if (key === 'alert') setView('responder');
            }}
            className={`flex flex-col items-center gap-1 rounded-[20px] py-2 text-[10px] ${
              active === key
                ? dark
                  ? 'bg-white/10 text-white'
                  : 'bg-slate-100 text-slate-900'
                : subText
            }`}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const LandingPage = () => (
    <PhoneShell>
      <div className="px-5 pt-6 pb-6">
        <div className="flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-white text-blue-600 shadow-2xl">
            <Shield size={42} />
          </div>
        </div>

        <div className="mt-7 text-center" dir="rtl">
          <h1 className="text-5xl font-black tracking-tight">LifeBand</h1>
          <p className={`mt-4 text-lg leading-8 ${subText}`}>
            تجربة أقرب لتطبيق موبايل حقيقي للرعاية الصحية والطوارئ.
          </p>
        </div>

        <div className="mt-8 space-y-4" dir="rtl">
          <button
            onClick={() => setView('dashboard')}
            className="w-full rounded-[28px] bg-white px-5 py-5 text-right text-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <User />
              <span className="text-lg font-black">دخول كمقدم رعاية</span>
            </div>
            <div className="mt-2 text-sm text-slate-500">واجهة يومية للمراقبة والتنبيهات.</div>
          </button>

          <button
            onClick={() => setView('responder')}
            className="w-full rounded-[28px] bg-red-600 px-5 py-5 text-right text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <Zap />
              <span className="text-lg font-black">دخول كمسعف</span>
            </div>
            <div className="mt-2 text-sm text-red-100">وصول سريع للموقع والملف الطبي.</div>
          </button>

          <button
            onClick={() => setView('band-sim')}
            className={`w-full rounded-[28px] border px-5 py-5 text-right ${card}`}
          >
            <div className="flex items-center justify-between">
              <Bell />
              <span className="text-lg font-black">محاكاة السوار</span>
            </div>
            <div className={`mt-2 text-sm ${subText}`}>تجربة تنبيه الدواء والتأكيد.</div>
          </button>
        </div>

        <div className={`mt-8 rounded-[28px] border p-5 ${card}`} dir="rtl">
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-sm ${subText}`}>المؤشر الحالي</div>
              <div className="mt-2 text-3xl font-black">الحالة مستقرة</div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 animate-ping rounded-full bg-red-500/25" />
              <div className="relative rounded-full bg-red-500 p-4">
                <Heart className="fill-white text-white" />
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className={`rounded-[22px] p-4 ${dark ? 'bg-black/20' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-400">نبض القلب</div>
              <div className="mt-2 text-2xl font-black">{heartRate} BPM</div>
            </div>
            <div className={`rounded-[22px] p-4 ${dark ? 'bg-black/20' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-400">الأكسجين</div>
              <div className="mt-2 text-2xl font-black">{oxygen}%</div>
            </div>
          </div>
        </div>
      </div>
    </PhoneShell>
  );

  const Dashboard = () => (
    <PhoneShell>
      <AppHeader title="لوحة المتابعة" subtitle="مقدم الرعاية" onBack={() => setView('landing')} />
      <div className="px-4 pt-4 pb-24 space-y-4" dir="rtl">
        <div className={`rounded-[30px] border p-5 ${card}`}>
          <div className="flex items-center justify-between">
            <div className="rounded-[20px] bg-red-500/15 p-4 text-red-400">
              <Heart className="animate-pulse fill-current" />
            </div>
            <div className="text-right">
              <div className={`text-sm ${subText}`}>نبض مباشر</div>
              <div className="text-4xl font-black">{heartRate}</div>
              <div className={`text-xs ${subText}`}>نبضة / دقيقة</div>
            </div>
          </div>

          <div className="mt-5 flex h-24 items-end gap-2 rounded-[22px] bg-gradient-to-r from-transparent via-red-500/10 to-transparent p-3">
            {[22, 48, 28, 66, 30, 58, 24, 72, 26, 54, 32, 68].map((h, i) => (
              <div
                key={i}
                className={`w-full rounded-full ${i % 3 === 0 ? 'bg-red-500' : 'bg-blue-400/70'} animate-pulse`}
                style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className={`rounded-[20px] p-3 ${dark ? 'bg-black/20' : 'bg-slate-50'}`}>
              <div className="text-[10px] text-slate-400">الأكسجين</div>
              <div className="mt-1 text-xl font-black">{oxygen}%</div>
            </div>
            <div className={`rounded-[20px] p-3 ${dark ? 'bg-black/20' : 'bg-slate-50'}`}>
              <div className="text-[10px] text-slate-400">آخر تحديث</div>
              <div className="mt-1 text-xl font-black">الآن</div>
            </div>
            <div className={`rounded-[20px] p-3 ${dark ? 'bg-black/20' : 'bg-slate-50'}`}>
              <div className="text-[10px] text-slate-400">الحالة</div>
              <div className="mt-1 text-xl font-black text-emerald-400">مستقرة</div>
            </div>
          </div>
        </div>

        <button
          onClick={triggerSOS}
          className="w-full rounded-[28px] bg-red-600 p-5 text-white shadow-xl"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white px-4 py-3 text-sm font-black text-red-600">SOS</span>
            <div className="text-right">
              <div className="text-lg font-black">زر الاستغاثة السريع</div>
              <div className="mt-1 text-xs text-red-100">إرسال الموقع والملف الطبي فورًا</div>
            </div>
          </div>
        </button>

        <div className={`rounded-[28px] border p-5 ${card}`}>
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-[18px] bg-blue-500/15 p-3 text-blue-400">
              <Bell />
            </div>
            <div className="text-right">
              <div className="text-lg font-black">الأدوية القادمة</div>
              <div className={`text-xs ${subText}`}>جدول اليوم</div>
            </div>
          </div>

          <div className="space-y-3">
            {[
              ['دواء الضغط', '08:00 مساءً'],
              ['دواء السكر', '10:00 مساءً'],
            ].map(([name, time]) => (
              <div key={name} className={`flex items-center justify-between rounded-[22px] p-4 ${dark ? 'bg-black/20' : 'bg-slate-50'}`}>
                <button
                  onClick={triggerMedicationAlert}
                  className="rounded-[16px] bg-blue-600 px-4 py-2 text-xs font-bold text-white"
                >
                  اختبار
                </button>
                <div className="text-right">
                  <div className="font-bold">{name}</div>
                  <div className={`text-xs ${subText}`}>{time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="home" />
    </PhoneShell>
  );

  const BandSimulation = () => (
    <PhoneShell>
      <AppHeader title="محاكاة السوار" subtitle="تجربة تنبيه الدواء" onBack={() => setView('dashboard')} />
      <div className="px-4 pt-6 pb-24 text-center">
        <div className={`rounded-[30px] border p-6 ${card}`}>
          <div className="mb-6" dir="rtl">
            <h2 className="text-2xl font-black">السوار الذكي</h2>
            <p className={`mt-2 text-sm ${subText}`}>واجهة أكثر شبهًا بتطبيق جوال متكامل.</p>
          </div>

          <div className="relative mx-auto flex h-72 w-72 max-w-full items-center justify-center">
            <div className={`absolute inset-3 rounded-full ${isAlerting ? 'animate-ping bg-blue-500/20' : 'bg-transparent'}`} />
            <div
              className={`relative flex h-60 w-60 flex-col items-center justify-center rounded-full border-8 transition-all duration-500 ${
                isAlerting
                  ? 'border-blue-500 shadow-[0_0_80px_rgba(59,130,246,0.45)]'
                  : isConfirmed
                  ? 'border-emerald-500 shadow-[0_0_80px_rgba(16,185,129,0.35)]'
                  : dark
                  ? 'border-white/10 bg-black/20'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              {isAlerting ? (
                <>
                  <Bell className="mb-4 h-16 w-16 animate-bounce text-blue-400" />
                  <div className="text-2xl font-black">موعد الدواء</div>
                  <div className="mt-2 text-sm text-blue-300">اهتزاز + ضوء أزرق</div>
                </>
              ) : isConfirmed ? (
                <>
                  <CheckCircle2 className="mb-4 h-16 w-16 text-emerald-400" />
                  <div className="text-2xl font-black">تم التأكيد</div>
                </>
              ) : (
                <>
                  <Heart className="mb-4 h-14 w-14 animate-pulse fill-red-500 text-red-500" />
                  <div className="text-4xl font-black">{heartRate}</div>
                  <div className={`text-sm ${subText}`}>وضع المراقبة النشط</div>
                </>
              )}
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {isAlerting ? (
              <button
                onClick={handleConfirmMedication}
                className="w-full rounded-full bg-blue-600 py-4 text-lg font-black text-white"
              >
                تأكيد أخذ الدواء
              </button>
            ) : (
              <button
                onClick={triggerMedicationAlert}
                className="w-full rounded-full bg-white py-4 text-lg font-black text-slate-900"
              >
                تشغيل تنبيه تجريبي
              </button>
            )}
          </div>
        </div>
      </div>
      <BottomNav active="settings" />
    </PhoneShell>
  );

  const EmergencyQR = () => (
    <PhoneShell>
      <AppHeader title="هوية الطوارئ" subtitle="ملف طبي سريع" onBack={() => setView('dashboard')} danger />
      <div className="px-4 pt-4 pb-24 space-y-4" dir="rtl">
        <div className={`rounded-[30px] border p-5 ${card}`}>
          <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <div className={`flex h-20 w-20 items-center justify-center rounded-[24px] ${dark ? 'bg-white/10' : 'bg-slate-100'}`}>
              <User size={34} />
            </div>
            <div>
              <div className="text-2xl font-black">محمد أحمد السالم</div>
              <div className={`text-sm ${subText}`}>68 سنة | قلب + سكري</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-[22px] border border-red-500/20 bg-red-500/10 p-4">
              <div className="text-xs text-red-300">فصيلة الدم</div>
              <div className="mt-2 text-3xl font-black text-red-400">O+</div>
            </div>
            <div className="rounded-[22px] border border-amber-500/20 bg-amber-500/10 p-4">
              <div className="text-xs text-amber-300">حساسية</div>
              <div className="mt-2 text-xl font-black text-amber-400">بنسلين</div>
            </div>
          </div>

          <div className={`mt-4 rounded-[22px] p-4 ${dark ? 'bg-black/20' : 'bg-slate-50'}`}>
            <div className="mb-2 flex items-center gap-2 font-bold">
              <AlertTriangle className="text-amber-400" size={18} />
              التاريخ المرضي
            </div>
            <ul className={`space-y-2 text-sm ${subText}`}>
              <li>• سكري النوع الثاني.</li>
              <li>• ارتفاع ضغط مزمن.</li>
              <li>• حساسية تجاه البنسلين.</li>
            </ul>
          </div>
        </div>

        <div className={`rounded-[30px] border p-5 ${card}`}>
          <div className={`rounded-[24px] p-6 text-center ${dark ? 'bg-white/5' : 'bg-slate-50'}`}>
            <QrCode className="mx-auto mb-3 h-24 w-24" />
            <div className="text-lg font-black">رمز الوصول السريع</div>
            <div className={`mt-2 text-xs ${subText}`}>يمكن استبداله لاحقًا بـ QR حقيقي.</div>
          </div>

          <a
            href="tel:0123456789"
            className="mt-4 flex items-center justify-between rounded-[22px] bg-blue-600 p-4 text-white"
          >
            <span className="text-xs">اتصال مباشر</span>
            <div className="flex items-center gap-3 font-bold">
              <Phone size={18} />
              ابنه: أحمد
            </div>
          </a>
        </div>
      </div>
      <BottomNav active="scan" />
    </PhoneShell>
  );

  const ResponderView = () => (
    <PhoneShell>
      <AppHeader title="وحدة الاستجابة" subtitle="عرض للمسعف" onBack={() => setView('landing')} danger />
      <div className="px-4 pt-4 pb-24 space-y-4" dir="rtl">
        <div className={`rounded-[30px] border p-4 ${card}`}>
          <div className="relative h-72 overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#0f172a_0%,#111827_100%)]">
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="absolute left-[38%] top-[28%] h-36 w-36 animate-ping rounded-full bg-red-500/15" />
            <div className="absolute left-[46%] top-[38%] text-red-500">
              <MapPin size={42} fill="currentColor" />
            </div>

            <div className="absolute bottom-3 left-3 right-3 rounded-[22px] border border-white/10 bg-slate-900/80 p-3 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400">الموقع</div>
                  <div className="mt-1 text-sm font-bold text-white">حي النخيل، الرياض</div>
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-slate-400">المسافة</div>
                  <div className="mt-1 text-sm font-black text-red-400">1.2 كم</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`rounded-[30px] border p-5 ${card}`}>
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-[18px] bg-red-500/15 p-3 text-red-400">
              <Radio className="animate-pulse" />
            </div>
            <div className="text-right">
              <div className="text-lg font-black">الإنذار نشط</div>
              <div className={`text-xs ${subText}`}>تم استقبال البلاغ</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-[22px] p-4 ${dark ? 'bg-black/20' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-400">نبض القلب</div>
              <div className="mt-2 text-3xl font-black text-red-400">{heartRate > 100 ? heartRate : 116}</div>
            </div>
            <div className={`rounded-[22px] p-4 ${dark ? 'bg-black/20' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-400">ETA</div>
              <div className="mt-2 text-3xl font-black text-blue-400">{eta} د</div>
            </div>
          </div>

          <button
            onClick={() => setView('emergency-qr')}
            className="mt-4 w-full rounded-[22px] bg-white py-4 text-sm font-black text-slate-900"
          >
            فتح تفاصيل الملف الطبي
          </button>
        </div>
      </div>
      <BottomNav active="alert" />
    </PhoneShell>
  );

  switch (view) {
    case 'dashboard':
      return <Dashboard />;
    case 'band-sim':
      return <BandSimulation />;
    case 'emergency-qr':
      return <EmergencyQR />;
    case 'responder':
      return <ResponderView />;
    default:
      return <LandingPage />;
  }
};

export default App;
