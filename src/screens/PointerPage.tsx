import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Activity, Zap } from 'lucide-react';
import { BackToDashboardLink } from '../components/ui/BackToDashboardLink';
import { DetailTitleHeader } from '../components/ui/DetailTitleHeader';
import { EmblaRail } from '../components/ui/EmblaRail';
import { KnowledgeTreeGroup, type KnowledgeTreeNode } from '../components/ui/KnowledgeTreeGroup';

type PointerProfile = {
  name: string;
  goal: string;
  quote: string;
  img: string;
  knowledgeNodes: KnowledgeTreeNode[];
};

export const PointerPage = () => {
  const { userId } = useParams();

  const userData: Record<string, PointerProfile> = {
    "alex-chen": {
      name: "Alex Chen",
      goal: "Generative Art & Shader Programming",
      quote: "Code is the brush, GPU is the canvas.",
      img: "https://picsum.photos/seed/alex/200/200",
      knowledgeNodes: [
        {
          title: "GENERATIVE VISUAL SYSTEMS",
          date: "2026.04",
          status: "current",
          children: [
            { title: "NOISE FIELDS", date: "2025.11", status: "completed" },
            { title: "GLSL SKETCHBOOK", date: "2026.03", status: "current" },
            { title: "LIVE VISUAL SETS", date: "2026.06", status: "pending" }
          ]
        },
        {
          title: "PROCEDURAL COMPOSITION",
          date: "2026.07",
          status: "pending",
          children: [
            { title: "COLOR THEORY", date: "2025.09", status: "completed" },
            { title: "MOTION RHYTHMS", date: "2026.05", status: "current" },
            { title: "AUDIO REACTIVITY", date: "2026.08", status: "pending" }
          ]
        }
      ]
    },
    "sarah-kim": {
      name: "Sarah Kim",
      goal: "Interactive Physics for WebGL",
      quote: "Simulating reality, one particle at a time.",
      img: "https://picsum.photos/seed/sarah/200/200",
      knowledgeNodes: [
        {
          title: "REALTIME PHYSICS LAB",
          date: "2026.04",
          status: "current",
          children: [
            { title: "RIGID BODY DYNAMICS", date: "2025.12", status: "completed" },
            { title: "COLLISION SOLVERS", date: "2026.03", status: "current" },
            { title: "SOFT BODY SYSTEMS", date: "2026.06", status: "pending" }
          ]
        },
        {
          title: "BROWSER SIMULATION UX",
          date: "2026.08",
          status: "pending",
          children: [
            { title: "PARTICLE INTERACTION", date: "2025.10", status: "completed" },
            { title: "WEBGL OPTIMIZATION", date: "2026.05", status: "current" },
            { title: "TACTILE CONTROLS", date: "2026.09", status: "pending" }
          ]
        }
      ]
    },
    "david-wu": {
      name: "David Wu",
      goal: "Mathematical Visualization in VR",
      quote: "Seeing the unseen through geometry.",
      img: "https://picsum.photos/seed/david/200/200",
      knowledgeNodes: [
        {
          title: "IMMERSIVE MATH SPACES",
          date: "2026.05",
          status: "current",
          children: [
            { title: "LINEAR ALGEBRA", date: "2025.08", status: "completed" },
            { title: "TOPOLOGY BASICS", date: "2026.02", status: "current" },
            { title: "N-DIMENSIONAL MAPPING", date: "2026.07", status: "pending" }
          ]
        },
        {
          title: "VR EXPLORATION TOOLS",
          date: "2026.09",
          status: "pending",
          children: [
            { title: "SPATIAL INTERFACES", date: "2025.11", status: "completed" },
            { title: "GESTURE NAVIGATION", date: "2026.04", status: "current" },
            { title: "COLLABORATIVE WORLDS", date: "2026.10", status: "pending" }
          ]
        }
      ]
    },
    "elena-rossi": {
      name: "Elena Rossi",
      goal: "Game Engine Architecture & C++",
      quote: "Performance is a feature, not an optimization.",
      img: "https://picsum.photos/seed/elena/200/200",
      knowledgeNodes: [
        {
          title: "ENGINE CORE SYSTEMS",
          date: "2026.04",
          status: "current",
          children: [
            { title: "MEMORY ALLOCATORS", date: "2025.10", status: "completed" },
            { title: "JOB SYSTEM DESIGN", date: "2026.03", status: "current" },
            { title: "ECS PIPELINES", date: "2026.06", status: "pending" }
          ]
        },
        {
          title: "RENDERING INFRASTRUCTURE",
          date: "2026.08",
          status: "pending",
          children: [
            { title: "RENDER GRAPH", date: "2025.12", status: "completed" },
            { title: "ASSET STREAMING", date: "2026.05", status: "current" },
            { title: "PLATFORM ABSTRACTION", date: "2026.09", status: "pending" }
          ]
        }
      ]
    },
    "overjoy": {
      name: "OVERJOY",
      goal: "Interactive Theory Visualization",
      quote: "수학, 물리학, 컴퓨터공학 이론을 시각화 및 게임화하는 아티스트",
      img: "https://picsum.photos/seed/overjoy/200/200",
      knowledgeNodes: [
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
      ]
    }
  };

  const user = userData[userId || ""] || userData["alex-chen"];

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white p-6 sm:p-12">
      <div className="film-grain" />

      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <nav className="flex justify-between items-center">
          <BackToDashboardLink />
        </nav>

        <main className="space-y-24">
        {/* User Profile Header */}
        <section className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 bg-vls-gray border border-vls-white/10 overflow-hidden">
            <img src={user.img} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-4 text-center md:text-left">
            <DetailTitleHeader
              title={`${user.name}'S POINTER`}
              size="lg"
              titleClassName="uppercase"
              className="justify-center md:justify-start"
            />
            <div className="flex gap-6 font-mono text-xs text-vls-white/60 tracking-widest uppercase justify-center md:justify-start">
              <div className="flex items-center gap-2">
                <Activity size={16} className="text-vls-red" />
                <span>Rank: Bronze</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-vls-red" />
                <span>Streak: 45 Days</span>
              </div>
            </div>
          </div>
        </section>

        {/* Goal Box */}
        <section className="space-y-8 flex flex-col items-center md:items-start">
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
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-vls-red" />
            <h3 className="font-display text-sm tracking-widest text-vls-white/60 uppercase">KNOWLEDGE ARCHITECTURE</h3>
          </div>

          <EmblaRail
            className="gap-12 pb-8"
            slideClassName="basis-auto"
            fullBleed
            fullBleedInsetClassName="[--embla-inline-padding:1.5rem] sm:[--embla-inline-padding:3rem]"
          >
            {user.knowledgeNodes.map((node, i) => (
              <KnowledgeTreeGroup key={i} node={node} className="pl-4" />
            ))}
          </EmblaRail>
        </section>
        </main>
      </div>
    </div>
  );
};
