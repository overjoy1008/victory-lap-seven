import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/ui/Logo';
import type { KnowledgeTreeNode } from '../components/ui/KnowledgeTreeGroup';
import { 
  User, 
  Zap, 
  AlertCircle, 
  ChevronRight,
  Plus,
  Trophy
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AssignmentsSection } from './sections/AssignmentsSection';
import { NewsSection } from './sections/NewsSection';
import { PointerSection } from './sections/PointerSection';
import { RecruitSection } from './sections/RecruitSection';
import { useAuth } from '../lib/auth/AuthContext';

const DashboardCard = ({ 
  title, 
  children, 
  icon: Icon, 
  hideTitle = false,
  titleStyle = 'mono',
  className
}: { 
  title: string, 
  children: React.ReactNode, 
  icon: any,
  hideTitle?: boolean,
  titleStyle?: 'mono' | 'heavy',
  className?: string
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn(
      "bg-vls-gray border border-vls-white/10 relative overflow-hidden group hover:border-vls-red/50 transition-colors flex flex-col gap-4",
      hideTitle ? "p-6 pt-4" : "p-6",
      className
    )}
  >
    <div className="flex items-center justify-between">
      {!hideTitle && (
        <div className="flex items-center gap-2">
          <Icon className={cn("w-5 h-5", titleStyle === 'heavy' ? "text-vls-white" : "text-vls-red")} />
          <h3 className={cn(
            "uppercase",
            titleStyle === 'heavy' 
              ? "heavy-header text-3xl text-vls-white tracking-tighter" 
              : "font-mono text-[10px] text-vls-white/60 tracking-[0.3em]"
          )}>
            {title}
          </h3>
        </div>
      )}
      <div className="w-2 h-2 rounded-full bg-vls-red/20 group-hover:bg-vls-red animate-pulse" />
    </div>
    <div className="relative z-10">
      {children}
    </div>
    {/* Decorative background element */}
    <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
      <Icon size={120} />
    </div>
  </motion.div>
);

const getContributionColor = (value: number) => {
  if (value === 0) return "bg-vls-white/5";
  if (value <= 2) return "bg-vls-red/30";
  if (value <= 5) return "bg-vls-red/60";
  if (value <= 9) return "bg-vls-red";
  return "bg-[#4d0000]"; // Darkest red
};

const DAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const STREAK_LABEL_COLUMN_WIDTH = '1.25rem';


export const DashboardPage = () => {
  const { profile } = useAuth();
  const [profileImage, setProfileImage] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [news, setNews] = React.useState<any[]>([]);
  const [selectedRecruitCategory, setSelectedRecruitCategory] = React.useState("All");
  const [recruits, setRecruits] = React.useState<any[]>([]);
  const [selectedAssignmentCategory, setSelectedAssignmentCategory] = React.useState("All");
  const [assignments, setAssignments] = React.useState<any[]>([]);

  const recruitColumns = React.useMemo(() => {
    const columns: any[][] = [];

    for (let i = 0; i < recruits.length; i += 2) {
      columns.push(recruits.slice(i, i + 2));
    }

    return columns;
  }, [recruits]);

  const pointerNodes = React.useMemo<KnowledgeTreeNode[]>(() => ([
    {
      title: "ADVANCED GRAPHICS ENGINE",
      date: "2026.04",
      status: "current",
      children: [
        { title: "LINEAR ALGEBRA II", date: "2025.12", status: "completed" },
        { title: "GPU ARCHITECTURE", date: "2026.03", status: "current" },
        { title: "SHADING LANGUAGES", date: "2026.05", status: "pending" }
      ]
    },
    {
      title: "PHYSICAL SIMULATION ART",
      date: "2026.06",
      status: "pending",
      children: [
        { title: "CLASSICAL MECHANICS", date: "2025.06", status: "completed" },
        { title: "FLUID DYNAMICS", date: "2026.07", status: "pending" },
        { title: "PARTICLE SYSTEMS", date: "2026.08", status: "pending" }
      ]
    },
    {
      title: "INTERACTIVE THEORY VIZ",
      date: "2026.09",
      status: "pending",
      children: [
        { title: "DATA STRUCTURES", date: "2025.03", status: "completed" },
        { title: "ALGORITHM DESIGN", date: "2025.09", status: "completed" },
        { title: "UI/UX PRINCIPLES", date: "2026.10", status: "pending" }
      ]
    }
  ]), []);

  React.useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(`/api/news?category=${selectedCategory}`);
        const data = await response.json();
        setNews(data);
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('dashboardNews', JSON.stringify(data));
        }
      } catch (error) {
        console.error("News fetch error:", error);
      }
    };
    fetchNews();
  }, [selectedCategory]);

  React.useEffect(() => {
    const fetchRecruits = async () => {
      try {
        const response = await fetch(`/api/recruit?category=${selectedRecruitCategory}`);
        const data = await response.json();
        setRecruits(data);
      } catch (error) {
        console.error("Recruit fetch error:", error);
      }
    };
    fetchRecruits();
  }, [selectedRecruitCategory]);

  React.useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const response = await fetch(`/api/assignments?category=${selectedAssignmentCategory}`);
        const data = await response.json();
        setAssignments(data);
      } catch (error) {
        console.error("Assignment fetch error:", error);
      }
    };
    fetchAssignments();
  }, [selectedAssignmentCategory]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const preventNativeDrag = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
  };

  // Get current date in KST
  const nowKST = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
  const todayDay = nowKST.getDay(); // 0 (Sun) to 6 (Sat)
  // Convert to our MO-SU index (0-6)
  const todayIdx = todayDay === 0 ? 6 : todayDay - 1;

  // Generate 12 weeks of data (84 days)
  const totalDays = 84;
  const weekCount = Math.ceil(totalDays / DAYS.length);
  const contributionData = Array.from({ length: totalDays }, (_, i) => {
    const daysFromToday = (totalDays - (7 - todayIdx)) - i;
    const date = new Date(nowKST);
    date.setDate(nowKST.getDate() - daysFromToday);
    
    const isFuture = daysFromToday < 0;
    return {
      value: isFuture ? -1 : Math.floor(Math.random() * 15),
      date: date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' }),
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      dayOfMonth: date.getDate()
    };
  });

  const monthLabels = contributionData.reduce<Array<{ label: string; column: number }>>((labels, item, index) => {
    if (item.value === -1 || item.dayOfMonth !== 1) {
      return labels;
    }

    const label = `${item.year}.${String(item.month).padStart(2, '0')}`;
    const column = Math.floor(index / DAYS.length) + 2;

    if (!labels.some((monthLabel) => monthLabel.label === label)) {
      labels.push({ label, column });
    }

    return labels;
  }, []);
  const displayHandle = profile?.handle || profile?.fullName || 'Runner';
  const displayTier = profile?.tier || 'Bronze';
  const displayExp = profile?.exp ?? 0;
  const displayStreak = profile?.streak ?? 0;
  const tierLabel = displayTier.toUpperCase();
  const expProgress = Math.min(100, Math.max(0, (displayExp / 1000) * 100));

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white p-6 relative overflow-x-hidden">
      <div className="film-grain" />
      
      <div className="flex justify-center">
      {/* Header */}
      <header className="flex w-full max-w-7xl flex-col items-center gap-8 py-12">
        <Logo size="md" />
        
        <div className="flex items-center gap-4">
          <div className="h-px w-8 bg-vls-white/20" />
          <span className="font-display text-xs text-vls-red italic tracking-[0.2em] uppercase">
            {displayHandle}'S DASHBOARD
          </span>
          <div className="h-px w-8 bg-vls-white/20" />
        </div>
      </header>
      </div>

      <div className="flex flex-col gap-24">
      <div className="flex justify-center">
      <div className="flex w-full max-w-7xl flex-col gap-6">
      {/* Main Grid */}
      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* PROFILE BOX */}
        <Link to="/profile" className="block h-full">
          <DashboardCard title="PROFILE" icon={User} hideTitle className="h-full">
            <div className="flex flex-col gap-4">
              <div className="flex items-end gap-4">
                <div 
                  className="w-16 h-16 bg-vls-white/5 border border-vls-white/10 flex items-center justify-center cursor-pointer group/avatar relative overflow-hidden"
                >
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User size={32} className="text-vls-white/20 group-hover/avatar:text-vls-red transition-colors" />
                  )}
                  <div className="absolute inset-0 bg-vls-red/40 opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center transition-opacity">
                    <Plus size={20} className="text-white" />
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl tracking-tighter text-[#FF7F50]">{tierLabel}</div>
                  <div className="font-mono text-[10px] text-vls-red tracking-widest uppercase">LAP 1</div>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between font-mono text-xs text-vls-white/60 uppercase">
                    <span>Experience Points</span>
                    <span>{displayExp.toLocaleString()} / 1,000</span>
                  </div>
                  <div className="h-1 bg-vls-white/5 w-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${expProgress}%` }}
                      className="h-full bg-vls-red"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="font-mono text-xs text-vls-white/60 uppercase tracking-widest flex justify-between">
                    <span>CONSISTENCY:</span>
                    <span className="text-vls-red">92%</span>
                  </div>
                  <div className="font-mono text-xs text-vls-white/60 uppercase tracking-widest flex justify-between">
                    <span>GPA:</span>
                    <span className="text-vls-white">4.1 / 4.5</span>
                  </div>
                </div>
              </div>
            </div>
          </DashboardCard>
        </Link>

        {/* STREAK BOX */}
        <DashboardCard title="STREAK" icon={Zap} titleStyle="heavy">
          <div className="flex flex-col gap-6">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl tracking-tighter text-vls-red">{displayStreak}</span>
              <span className="font-display text-lg tracking-tighter">DAYS</span>
            </div>
            
            <div className="relative">
              <div className="flex gap-3">
                <div className="flex-1">
                  <div
                    className="grid grid-rows-7 items-stretch gap-1"
                    style={{ gridTemplateColumns: `${STREAK_LABEL_COLUMN_WIDTH} repeat(${weekCount}, minmax(0, 1fr))` }}
                  >
                    {DAYS.map((day, rowIdx) => (
                      <div
                        key={day}
                      className="flex w-5 items-center"
                      style={{ gridColumn: 1, gridRow: rowIdx + 1 }}
                      >
                        <span className="font-mono text-[8px] text-vls-white/60 leading-none">
                          {day}
                        </span>
                      </div>
                    ))}

                    {contributionData.map((item, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "aspect-square border border-vls-white/5 transition-colors duration-500 relative group/box",
                          item.value === -1 ? "opacity-0 pointer-events-none" : getContributionColor(item.value)
                        )}
                        style={{
                          gridColumn: Math.floor(i / DAYS.length) + 2,
                          gridRow: (i % DAYS.length) + 1
                        }}
                      >
                        {item.value !== -1 && (
                          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[calc(100%+0.5rem)] hidden group-hover/box:block z-50 pointer-events-none">
                            <div className="bg-vls-white text-vls-black text-[8px] font-mono px-1.5 py-0.5 whitespace-nowrap shadow-xl">
                              {item.date} : {item.value} LAPS
                            </div>
                            <div className="w-1.5 h-1.5 bg-vls-white rotate-45 absolute -bottom-0.5 left-1/2 -translate-x-1/2" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {/* Month Labels */}
                  <div className="pt-3">
                    <div
                      className="grid h-6 grid-rows-1 gap-1 font-mono text-[8px] text-vls-white/40 tracking-widest"
                      style={{ gridTemplateColumns: `${STREAK_LABEL_COLUMN_WIDTH} repeat(${weekCount}, minmax(0, 1fr))` }}
                    >
                      {monthLabels.map(m => (
                        <span
                          key={m.label}
                          className="inline-block w-max self-start justify-self-center whitespace-nowrap"
                          style={{ gridColumn: m.column, gridRow: 1 }}
                        >
                          {m.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* URGENT BOX */}
        <DashboardCard title="URGENT" icon={AlertCircle} titleStyle="heavy">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              {[
                "MASTER THE ARCHIVE FLOW",
                "DAILY RHYTHM CHECK",
                "SESSION EXPORT: VLS-07"
              ].map((task, i) => (
                <div key={i} className="flex items-center justify-between group/item cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-4 bg-vls-red" />
                    <span className="font-display text-sm tracking-tight group-hover/item:text-vls-red transition-colors">
                      {task}
                    </span>
                  </div>
                  <ChevronRight size={14} className="text-vls-white/20 group-hover/item:translate-x-1 transition-transform" />
                </div>
              ))}
            </div>
            <button className="w-full border border-dashed border-vls-white/20 py-2 font-mono text-xs text-vls-white/60 hover:border-vls-red hover:text-vls-red transition-colors uppercase tracking-widest">
              + INITIALIZE NEW TASK
            </button>
          </div>
        </DashboardCard>
      </main>

      {/* LEADERBOARD PREVIEW BOX */}
      <section className="w-full">
        <Link to="/leaderboard" className="block">
          <DashboardCard title="LEADERBOARD" icon={Trophy} titleStyle="heavy">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-8">
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-vls-white/60 uppercase tracking-widest">Global Rank</span>
                  <span className="font-display text-3xl text-vls-red tracking-tighter">#999</span>
                </div>
                <div className="h-8 w-px bg-vls-white/10 hidden sm:block" />
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-vls-white/60 uppercase tracking-widest">Top Category</span>
                  <span className="font-display text-xl text-vls-white tracking-tighter uppercase">GPA (Top 8)</span>
                </div>
              </div>
              
              <div className="flex items-center overflow-hidden">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full ring-2 ring-vls-black bg-vls-gray border border-vls-white/10 flex items-center justify-center"
                    style={{ transform: `translateX(-${(i - 1) * 12}px)` }}
                  >
                    <User size={16} className="text-vls-white/20" />
                  </div>
                ))}
                <div
                  className="h-10 w-10 rounded-full ring-2 ring-vls-black bg-vls-red flex items-center justify-center font-mono text-[10px] text-white"
                  style={{ transform: 'translateX(-48px)' }}
                >
                  +99
                </div>
              </div>

              <div className="flex items-center gap-2 text-vls-red font-mono text-xs font-medium tracking-widest uppercase group-hover:translate-x-2 transition-transform">
                View All Rankings <ChevronRight size={14} />
              </div>
            </div>
          </DashboardCard>
        </Link>
      </section>
      </div>
      </div>

      <div className="flex justify-center">
      <div className="flex w-full max-w-7xl flex-col gap-24">
      <div className="order-1 flex flex-col gap-24 pt-8">
        <PointerSection pointerNodes={pointerNodes} preventNativeDrag={preventNativeDrag} />
        <AssignmentsSection
          assignments={assignments}
          selectedAssignmentCategory={selectedAssignmentCategory}
          setSelectedAssignmentCategory={setSelectedAssignmentCategory}
          preventNativeDrag={preventNativeDrag}
        />
      </div>
      <NewsSection
        news={news}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        preventNativeDrag={preventNativeDrag}
      />
      <RecruitSection
        recruitColumns={recruitColumns}
        selectedRecruitCategory={selectedRecruitCategory}
        setSelectedRecruitCategory={setSelectedRecruitCategory}
        preventNativeDrag={preventNativeDrag}
      />
      </div>
      </div>

      {/* Footer Metadata */}
      <div className="flex justify-center">
      <footer className="w-full max-w-7xl border-t border-vls-white/10 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex gap-8 font-mono text-[9px] text-vls-white/20 tracking-widest uppercase">
          <span>Archive_ID: VLS-07-2026</span>
          <span>Status: Live_Session</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] text-vls-red tracking-widest uppercase">
          <div className="w-1.5 h-1.5 rounded-full bg-vls-red animate-pulse" />
          RECORDING_IN_PROGRESS
        </div>
      </footer>
      </div>
      </div>
    </div>
  );
};
