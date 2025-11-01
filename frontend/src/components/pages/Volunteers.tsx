<<<<<<< HEAD
// src/components/psges/Volunteers.tsx
import { useEffect, useMemo, useState } from 'react';
import { Users, Clock, CheckCircle, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import StatCard from '../ui/StatCard';
import DonutChart from '../ui/DonutChart';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1';

function getAccessToken() {
  return (
    localStorage.getItem('access_token') ||
    sessionStorage.getItem('access_token') ||
    ''
  );
}

export default function Volunteers() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // --- Fetched stats (when logged in) ---
  const [totalHours, setTotalHours] = useState<number | null>(null);
  const [applicationsCount, setApplicationsCount] = useState<number | null>(null);
  const [tasksCount, setTasksCount] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // --- Demo donut (no gender API yet, keep sample) ---
  const donutData = useMemo(
    () => ({
      total: 100,
      segments: [
        { value: 52, color: '#711f2c', label: 'رجال' },
        { value: 48, color: '#DFC775', label: 'نساء' },
      ],
    }),
    []
  );

  // --- Default demo stats (fallback when logged out or API fails) ---
  const fallbackStats = useMemo(
    () => [
      { icon: <Users size={20} />, value: 170, label: 'متطوع' },
      { icon: <Clock size={20} />, value: 284, label: 'ساعة تطوعية' },
      { icon: <CheckCircle size={20} />, value: 32, label: 'مشاركات' },
      { icon: <Award size={20} />, value: 21, label: 'نجاحات' },
    ],
    []
  );

  // --- Fetch real stats if logged in ---
  useEffect(() => {
    const access = getAccessToken();
    if (!user || !access) {
      // Not logged in → keep demo numbers
      setTotalHours(null);
      setApplicationsCount(null);
      setTasksCount(null);
      return;
    }

    let cancelled = false;
    const fetchAll = async () => {
      try {
        setLoading(true);

        const [profileRes, appsRes, tasksRes] = await Promise.all([
          fetch(`${API_URL}/volunteers/volunteers/me/profile/`, {
            headers: { Authorization: `Bearer ${access}` },
          }),
          fetch(`${API_URL}/volunteers/volunteers/me/applications/`, {
            headers: { Authorization: `Bearer ${access}` },
          }),
          fetch(`${API_URL}/volunteers/volunteers/me/tasks/`, {
            headers: { Authorization: `Bearer ${access}` },
          }),
        ]);

        // Profile
        if (profileRes.ok) {
          const profile = await profileRes.json();
          if (!cancelled) setTotalHours(Number(profile?.total_hours || 0));
        } else if (!cancelled) setTotalHours(null);

        // Applications
        if (appsRes.ok) {
          const apps = await appsRes.json();
          if (!cancelled) setApplicationsCount(Array.isArray(apps) ? apps.length : 0);
        } else if (!cancelled) setApplicationsCount(null);

        // Tasks
        if (tasksRes.ok) {
          const tasks = await tasksRes.json();
          if (!cancelled) setTasksCount(Array.isArray(tasks) ? tasks.length : 0);
        } else if (!cancelled) setTasksCount(null);
      } catch {
        if (!cancelled) {
          setTotalHours(null);
          setApplicationsCount(null);
          setTasksCount(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, [user]);

  // Build the stat cards (prefer real values if present)
  const statsToShow = useMemo(() => {
    if (!user) return fallbackStats;
    return [
      { icon: <Users size={20} />, value: applicationsCount ?? 0, label: 'طلب تطوع' },
      { icon: <Clock size={20} />, value: totalHours ?? 0, label: 'ساعة مسجلة' },
      { icon: <CheckCircle size={20} />, value: tasksCount ?? 0, label: 'مهام' },
      { icon: <Award size={20} />, value: 0, label: 'إنجازات' }, // no API yet
    ];
  }, [user, applicationsCount, totalHours, tasksCount, fallbackStats]);

  return (
    <div className="min-h-screen bg-[#f7f7f7]" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Main Container */}
        <div className="rounded-3xl bg-white shadow-[0_10px_30px_rgba(0,0,0,.06)] p-6 md:p-8 relative animate-fadeIn">
          {/* Top border glow */}
          <div className="absolute inset-x-6 top-0 h-[2px] bg-[#DFC775]/60 rounded-full"></div>

          {/* First Row - Donut Chart and Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Donut Chart */}
            <div className="animate-slideUp">
              <DonutChart total={donutData.total} segments={donutData.segments} />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {statsToShow.map((stat, index) => (
                <StatCard
                  key={index}
                  icon={stat.icon}
                  value={loading ? '...' : stat.value}
                  label={stat.label}
                  className="animate-fadeIn"
                  style={{ animationDelay: `${index * 80}ms` }}
                />
              ))}
=======
import { Users, Clock, CheckCircle, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DonutChart from '../ui/DonutChart';

export default function Volunteers() {
  const navigate = useNavigate();

  // force english digits even if browser is Arabic
  const toEn = (n: number) => n.toLocaleString('en-US');

  const donutData = {
    total: 100,
    segments: [
      { value: 52, color: '#711f2c', label: 'رجال' },
      { value: 48, color: '#DFC775', label: 'نساء' }
    ]
  };

  const stats = [
    { icon: Users, value: 170, label: 'متطوع', accent: '#711f2c' },
    { icon: Clock, value: 284, label: 'ساعة تطوعية', accent: '#DFC775' },
    { icon: CheckCircle, value: 32, label: 'مشاركات', accent: '#4caf50' },
    { icon: Award, value: 21, label: 'نجاحات', accent: '#ff9800' }
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f7]">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Main Container */}
        <div
          className="
            rounded-3xl bg-white
            shadow-[0_14px_40px_rgba(0,0,0,.04)]
            p-6 md:p-8 relative
            transition-all duration-500
            hover:shadow-[0_18px_55px_rgba(0,0,0,.05)]
          "
        >
          {/* Top border glow */}
          <div className="absolute inset-x-6 top-0 h-[2px] bg-[#DFC775]/70 rounded-full pointer-events-none" />

          {/* First Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Donut with animation */}
            <div
              className="
                origin-center
                animate-[fadeUp_0.6s_ease-out]
                hover:scale-[1.015]
                transition-transform duration-300
              "
            >
              <DonutChart
                total={donutData.total}
                segments={donutData.segments}
              />
            </div>

            {/* Stats as real cards */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="
                      flex items-center gap-4
                      bg-white/90
                      border border-[#f1f1f1]
                      rounded-2xl
                      p-4
                      shadow-sm
                      transition-all duration-300
                      hover:shadow-md hover:-translate-y-1
                    "
                    style={{ animation: `fadeUp 0.4s ease-out ${i * 0.06}s both` } as React.CSSProperties}
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm"
                      style={{ backgroundColor: `${stat.accent}15`, color: stat.accent }}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xl font-semibold text-slate-900 leading-tight">
                        {toEn(stat.value)}
                      </span>
                      <span className="text-sm text-slate-500">{stat.label}</span>
                    </div>
                  </div>
                );
              })}
>>>>>>> 996518641490e9264d5a93bfd853634fe014080a
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
<<<<<<< HEAD
            {!user ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="rounded-full bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-3 transition-all focus-visible:ring-2 ring-brand-600 ring-offset-2"
                >
                  تسجيل جديد كمتطوع
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/signin')}
                  className="rounded-full border-2 border-[#DFC775] text-[#DFC775] bg-white hover:bg-[#FFF5D6] font-semibold px-8 py-3 transition-all focus-visible:ring-2 ring-brand-600 ring-offset-2"
                >
                  تسجيل الدخول
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="rounded-full bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-3 transition-all focus-visible:ring-2 ring-brand-600 ring-offset-2"
                >
                  استكشاف المشاريع
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/my-applications')}
                  className="rounded-full border-2 border-[#DFC775] text-[#DFC775] bg-white hover:bg-[#FFF5D6] font-semibold px-8 py-3 transition-all focus-visible:ring-2 ring-brand-600 ring-offset-2"
                >
                  طلباتي
                </button>
              </>
            )}
          </div>
        </div>
      </div>
=======
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="
                rounded-full bg-[#711f2c]
                hover:bg-[#5a1823]
                text-white font-semibold
                px-8 py-3
                transition-all duration-200
                focus-visible:ring-2 ring-[#711f2c] ring-offset-2 ring-offset-white
                shadow-[0_10px_25px_rgba(113,31,44,.35)]
              "
            >
              تسجيل جديد كمتطوع
            </button>

            <button
              type="button"
              onClick={() => navigate('/signin')}
              className="
                rounded-full border-2 border-[#DFC775]
                text-[#711f2c]
                bg-white
                hover:bg-[#fff8e3]
                font-semibold
                px-8 py-3
                transition-all duration-200
                focus-visible:ring-2 ring-[#DFC775] ring-offset-2 ring-offset-white
              "
            >
              تسجيل الدخول
            </button>
          </div>
        </div>
      </div>

      {/* inline keyframes for fadeUp (if Tailwind config doesn’t have it) */}
      <style>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
>>>>>>> 996518641490e9264d5a93bfd853634fe014080a
    </div>
  );
}
