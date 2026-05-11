import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { EmblaRail } from '../../components/ui/EmblaRail';
import { KnowledgeTreeGroup, type KnowledgeTreeNode } from '../../components/ui/KnowledgeTreeGroup';
import { containsHangul } from '../../lib/containsHangul';
import { cn } from '../../lib/utils';

type PointerSectionProps = {
  pointerNodes: KnowledgeTreeNode[];
  preventNativeDrag: (e: React.DragEvent<HTMLElement>) => void;
};

export const PointerSection = ({
  pointerNodes,
  preventNativeDrag,
}: PointerSectionProps) => (
  <section className="flex w-full flex-col gap-12 pb-16">
    <div className="flex items-baseline gap-4">
      <h2 className="heavy-header text-4xl sm:text-6xl text-vls-white tracking-tighter">*POINTER</h2>
      <div className="h-px flex-1 bg-vls-white/10" />
    </div>

    {/* Core Objective */}
    <div className="flex justify-start">
      <Link to="/pointer/overjoy">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="border-2 border-vls-red bg-vls-black px-8 py-6 relative group overflow-hidden w-full lg:max-w-4xl"
        >
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-vls-red" />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-vls-red" />
          
          <div className="relative z-10 flex flex-col items-center text-center gap-3">
            <div className="font-serif text-xl sm:text-2xl text-vls-white italic tracking-tight leading-tight max-w-md lg:max-w-3xl">
              "수학, 물리학, 컴퓨터공학 이론을 시각화 및 게임화하는 아티스트"
            </div>
            <div className="h-px w-12 bg-vls-red/50" />
            <div className="font-display text-sm sm:text-base text-vls-red tracking-tighter uppercase">
              Interactive Theory Visualization
            </div>
          </div>

          {/* Decorative background grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <div className="grid grid-cols-6 h-full">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="border-r border-vls-white h-full" />
              ))}
            </div>
          </div>
        </motion.div>
      </Link>
    </div>

    {/* Tree Structure - Horizontal Scroll Style */}
    <EmblaRail className="gap-0 pb-8" slideClassName="basis-auto" fullBleed>
      {pointerNodes.map((node, i) => (
        <KnowledgeTreeGroup key={i} node={node} className="pl-4 pr-12" />
      ))}
    </EmblaRail>

    {/* SIMILAR MINDS SECTION */}
    <div className="flex flex-col gap-6 pt-2">
      <div className="flex items-center gap-3">
        <div className="w-1 h-4 bg-vls-red" />
        <h3 className="font-display text-sm tracking-widest text-vls-white/60 uppercase">SIMILAR MINDS</h3>
      </div>
      
      <EmblaRail className="gap-4 pb-8" slideClassName="basis-auto" overlayWidthClassName="w-24 sm:w-28" fullBleed>
          {[
            { name: "Alex Chen", id: "alex-chen", goal: "Generative Art & Shader Programming", img: "https://picsum.photos/seed/alex/100/100" },
            { name: "Sarah Kim", id: "sarah-kim", goal: "Interactive Physics for WebGL", img: "https://picsum.photos/seed/sarah/100/100" },
            { name: "David Wu", id: "david-wu", goal: "Mathematical Visualization in VR", img: "https://picsum.photos/seed/david/100/100" },
            { name: "Elena Rossi", id: "elena-rossi", goal: "Game Engine Architecture & C++", img: "https://picsum.photos/seed/elena/100/100" }
          ].map((user, i) => (
            <Link
              to={`/pointer/${user.id}`}
              key={i}
              draggable={false}
              onDragStart={preventNativeDrag}
              className="block"
            >
              <div className="w-80 bg-vls-gray border border-vls-white/5 p-4 flex items-center gap-4 hover:border-vls-red/30 transition-colors group/mind h-full">
                <img src={user.img} alt={user.name} draggable={false} onDragStart={preventNativeDrag} className="w-12 h-12 rounded-full border border-vls-white/10" referrerPolicy="no-referrer" />
                <div className="flex-1 flex flex-col gap-1 overflow-hidden">
                  <div className={cn(
                    "font-display text-xs text-vls-white tracking-tight",
                    containsHangul(user.name) && "display-ko-fallback"
                  )}>{user.name}</div>
                  <div className="font-kr text-xs text-vls-white/60">{user.goal}</div>
                </div>
              </div>
            </Link>
          ))}
      </EmblaRail>
    </div>
  </section>
);
