import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Square, 
  Activity, 
  Terminal, 
  Layers, 
  Hash, 
  ChevronRight, 
  Plus, 
  X,
  Volume2,
  Mic2,
  Disc
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { UserStats, Task, Tier, calculateTier, TIER_THRESHOLDS } from './types';
import { getCoachFeedback } from './services/aiService';
import { cn } from './lib/utils';
import { LoginPage } from './screens/LoginPage';
import { RegisterPage } from './screens/RegisterPage';
import { DashboardPage } from './screens/DashboardPage';
import { CoursePage } from './screens/CoursePage';
import { AssignmentPage } from './screens/AssignmentPage';
import { NewsPage } from './screens/NewsPage';
import { RecruitPage } from './screens/RecruitPage';
import { PointerPage } from './screens/PointerPage';
import { ProfilePage } from './screens/ProfilePage';
import { LeaderboardPage } from './screens/LeaderboardPage';
import { Logo } from './components/ui/Logo';

const GRADE_DATA = [
  { month: 'JAN', grade: 'A+', score: 95 },
  { month: 'FEB', grade: 'B', score: 82 },
  { month: 'MAR', grade: 'A', score: 90 },
  { month: 'APR', grade: 'C+', score: 75 },
  { month: 'MAY', grade: 'A+', score: 98 },
  { month: 'JUN', grade: 'B+', score: 88 },
];

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white flex items-center justify-center overflow-hidden">
      <div className="film-grain" />
      
      <main className="p-6 text-center">
        <section className="space-y-2">
          <Logo size="xl" />
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-4 pt-2 sm:pt-4 justify-center relative z-20"
          >
            <div className="h-px w-8 sm:w-12 bg-vls-white/20" />
            <span className="font-display text-sm sm:text-2xl text-vls-red italic tracking-widest">QUANTITATIVE_RESULTS</span>
            <div className="h-px w-8 sm:w-12 bg-vls-white/20" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="pt-8 sm:pt-12 flex flex-col items-center gap-4 sm:gap-5 relative z-30"
          >
            <button 
              onClick={() => navigate('/register')}
              className="group relative bg-vls-red text-vls-white px-6 py-3 sm:px-8 sm:py-4 font-display text-lg sm:text-2xl tracking-tighter hover:bg-white hover:text-vls-red transition-all duration-300 active:scale-95 shadow-[0_0_30px_rgba(204,0,0,0.4)]"
            >
              START YOUR LAP
            </button>

            <button 
              onClick={() => navigate('/login')}
              className="font-kr text-[10px] sm:text-sm text-vls-white tracking-tight hover:text-vls-red transition-colors group"
            >
              이미 계정이 있나요? <span className="underline underline-offset-4 decoration-vls-white group-hover:decoration-vls-red">로그인</span>
            </button>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/course/:courseId" element={<CoursePage />} />
        <Route path="/assignment/:assignmentId" element={<AssignmentPage />} />
        <Route path="/news/:newsId" element={<NewsPage />} />
        <Route path="/recruit/:recruitId" element={<RecruitPage />} />
        <Route path="/pointer/:userId" element={<PointerPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}
