import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trophy, Zap, Star, BookOpen, User } from 'lucide-react';
import { BackToDashboardLink } from '../components/ui/BackToDashboardLink';
import { DetailTitleHeader } from '../components/ui/DetailTitleHeader';
import { cn } from '../lib/utils';
import { Tag } from '../components/ui/Tag';

type Category = 'CREDITS' | 'STREAK' | 'GPA' | 'COURSES';

const LEADERBOARD_DATA: Record<Category, any[]> = {
  CREDITS: [
    { name: "Alex Chen", value: "12,450", rank: 1, tier: "DIAMOND" },
    { name: "Sarah Kim", value: "11,200", rank: 2, tier: "PLATINUM" },
    { name: "David Wu", value: "9,800", rank: 3, tier: "PLATINUM" },
    { name: "Elena Rossi", value: "8,900", rank: 4, tier: "PLATINUM" },
    { name: "OVERJOY", value: "0", rank: 999, tier: "BRONZE", isMe: true },
  ],
  STREAK: [
    { name: "Sarah Kim", value: "124", rank: 1, tier: "PLATINUM" },
    { name: "Alex Chen", value: "98", rank: 2, tier: "DIAMOND" },
    { name: "OVERJOY", value: "21", rank: 15, tier: "BRONZE", isMe: true },
  ],
  GPA: [
    { name: "David Wu", value: "4.45", rank: 1, tier: "PLATINUM" },
    { name: "Elena Rossi", value: "4.38", rank: 2, tier: "PLATINUM" },
    { name: "OVERJOY", value: "4.10", rank: 8, tier: "BRONZE", isMe: true },
  ],
  COURSES: [
    { name: "Elena Rossi", value: "18", rank: 1, tier: "PLATINUM" },
    { name: "Alex Chen", value: "15", rank: 2, tier: "DIAMOND" },
    { name: "OVERJOY", value: "5", rank: 24, tier: "BRONZE", isMe: true },
  ]
};

export const LeaderboardPage = () => {
  const [category, setCategory] = React.useState<Category>('CREDITS');

  const categories = [
    { id: 'CREDITS' as Category, label: 'EXP', icon: Star },
    { id: 'STREAK' as Category, label: 'STREAK', icon: Zap },
    { id: 'GPA' as Category, label: 'GPA', icon: Trophy },
    { id: 'COURSES' as Category, label: 'COURSES', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white p-6 sm:p-12">
      <div className="film-grain" />

      <div className="flex flex-col items-center gap-16">
        <nav className="flex w-full max-w-7xl justify-between items-center">
          <BackToDashboardLink />
        </nav>

        <main className="flex w-full max-w-5xl flex-col gap-12">
        <header className="flex flex-col gap-6">
          <DetailTitleHeader
            title="LEADERBOARD"
            size="lg"
            titleClassName="uppercase"
          />
          
          <div className="flex flex-wrap gap-2 sm:gap-4">
            {categories.map((cat) => (
              <Tag
                key={cat.id}
                size="lg"
                onClick={() => setCategory(cat.id)}
                active={category === cat.id}
                className="gap-2"
              >
                <cat.icon size={16} />
                {cat.label}
              </Tag>
            ))}
          </div>
        </header>

        <div className="flex flex-col gap-4">
          {/* Top 10 List */}
          <div className="bg-vls-gray border border-vls-white/10 overflow-hidden">
            <div className="grid grid-cols-12 p-4 border-b border-vls-white/10 font-mono text-xs text-vls-white/60 uppercase tracking-widest bg-vls-white/5">
              <div className="col-span-1">Rank</div>
              <div className="col-span-6 sm:col-span-7">User</div>
              <div className="col-span-3 sm:col-span-2">Tier</div>
              <div className="col-span-2 text-right">Value</div>
            </div>
            
            <div className="divide-y divide-vls-white/5">
              {LEADERBOARD_DATA[category].filter(u => u.rank <= 10).map((user, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "grid grid-cols-12 p-4 items-center transition-colors group",
                    user.isMe ? "bg-vls-red/5" : "hover:bg-vls-white/5"
                  )}
                >
                  <div className="col-span-1 font-display text-lg tracking-tighter text-vls-white/60 group-hover:text-vls-red transition-colors">
                    #{user.rank}
                  </div>
                  <div className="col-span-6 sm:col-span-7 flex items-center gap-3">
                    <div className="w-8 h-8 bg-vls-white/5 border border-vls-white/10 flex items-center justify-center">
                      <User size={18} className="text-vls-white/60" />
                    </div>
                    <span className={cn(
                      "font-display text-sm tracking-tight",
                      user.isMe ? "text-vls-red" : "text-vls-white"
                    )}>
                      {user.name}
                    </span>
                  </div>
                  <div className="col-span-3 sm:col-span-2">
                    <span className="font-mono text-xs font-medium tracking-widest px-2 py-0.5 border border-vls-white/10 text-vls-white/60">
                      {user.tier}
                    </span>
                  </div>
                  <div className="col-span-2 text-right font-display text-lg tracking-tighter text-vls-red">
                    {user.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* My Rank (If not in top 10) */}
          {LEADERBOARD_DATA[category].find(u => u.isMe && u.rank > 10) && (
            <div className="flex flex-col gap-4 pt-8">
              <div className="font-mono text-xs text-vls-white/60 uppercase tracking-widest text-center">Your Position</div>
              <div className="bg-vls-red/10 border border-vls-red/30 p-4 grid grid-cols-12 items-center">
                {LEADERBOARD_DATA[category].filter(u => u.isMe).map((user, i) => (
                  <React.Fragment key={i}>
                    <div className="col-span-1 font-display text-lg tracking-tighter text-vls-red">#{user.rank}</div>
                    <div className="col-span-6 sm:col-span-7 flex items-center gap-3">
                      <div className="w-8 h-8 bg-vls-red/20 border border-vls-red/30 flex items-center justify-center">
                        <User size={18} className="text-vls-red" />
                      </div>
                      <span className="font-display text-sm tracking-tight text-vls-red">{user.name}</span>
                    </div>
                    <div className="col-span-3 sm:col-span-2">
                      <span className="font-mono text-xs font-medium tracking-widest px-2 py-0.5 border border-vls-red/30 text-vls-red">
                        {user.tier}
                      </span>
                    </div>
                    <div className="col-span-2 text-right font-display text-lg tracking-tighter text-vls-red">{user.value}</div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}
        </div>
        </main>
      </div>
    </div>
  );
};
