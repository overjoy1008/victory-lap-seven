import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Activity, Zap } from 'lucide-react';
import { BackToDashboardLink } from '../components/ui/BackToDashboardLink';
import { DetailTitleHeader } from '../components/ui/DetailTitleHeader';
import { KnowledgeTreeGroup } from '../components/ui/KnowledgeTreeGroup';
import { pointerProfiles } from '../lib/pointerProfiles';
import { useAuth } from '../lib/auth/AuthContext';

export const PointerPage = () => {
  const { userId } = useParams();
  const { profile } = useAuth();
  const isOwnPointer = Boolean(profile && userId && [profile.handle, profile.uid].includes(userId));
  const fallbackUser = pointerProfiles[userId || ""] || pointerProfiles["steve-jobs"];
  const user = isOwnPointer
    ? {
        ...fallbackUser,
        name: profile?.fullName || profile?.handle || "Runner",
        rank: profile?.tier || "Bronze",
        streak: profile?.streak || 0,
      }
    : fallbackUser;

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white p-6 sm:p-12">
      <div className="film-grain" />

      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <nav className="flex justify-between items-center">
          <BackToDashboardLink />
        </nav>

        <main className="flex flex-col gap-24">
        {/* User Profile Header */}
        <section className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 bg-vls-gray border border-vls-white/10 overflow-hidden">
            <img src={user.img} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="flex flex-col gap-4 text-center md:text-left">
            <DetailTitleHeader
              title={`${user.name}'S POINTER`}
              size="lg"
              titleClassName="uppercase"
              className="justify-center md:justify-start"
            />
            <div className="flex gap-6 font-mono text-xs text-vls-white/60 tracking-widest uppercase justify-center md:justify-start">
              <div className="flex items-center gap-2">
                <Activity size={16} className="text-vls-red" />
                <span>Rank: {user.rank}</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-vls-red" />
                <span>Streak: {user.streak.toLocaleString()} Days</span>
              </div>
            </div>
          </div>
        </section>

        {/* Goal Box */}
        <section className="flex flex-col items-center gap-8 md:items-start">
          <div className="flex items-center gap-3 w-full">
            <div className="w-1 h-4 bg-vls-red" />
            <h3 className="font-display text-sm tracking-widest text-vls-white/60 uppercase">CURRENT GOAL</h3>
          </div>

          <div className="border-2 border-vls-red bg-vls-black px-8 py-6 relative group overflow-hidden w-full lg:max-w-4xl">
            <div className="absolute -top-2 -left-2 w-4 h-4 bg-vls-red" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-vls-red" />

            <div className="relative z-10 flex flex-col items-center text-center gap-3">
              <div className="font-serif text-xl sm:text-2xl text-vls-white italic tracking-tight leading-tight max-w-md lg:max-w-3xl">
                "{user.quote}"
              </div>
              <div className="h-px w-12 bg-vls-red/50" />
              <div className="font-display text-sm sm:text-base text-vls-red tracking-tighter uppercase">
                {user.goal}
              </div>
            </div>
          </div>
        </section>

        {/* Tree Structure */}
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-vls-red" />
            <h3 className="font-display text-sm tracking-widest text-vls-white/60 uppercase">KNOWLEDGE ARCHITECTURE</h3>
          </div>

          <div className="grid w-full max-w-5xl grid-cols-1 gap-3">
            {user.knowledgeNodes.map((node, i) => (
              <KnowledgeTreeGroup key={i} node={node} />
            ))}
          </div>
        </section>
        </main>
      </div>
    </div>
  );
};
