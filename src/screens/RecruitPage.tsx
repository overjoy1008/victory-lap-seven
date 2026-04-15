import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Briefcase, DollarSign, Calendar, Globe, Send } from 'lucide-react';
import { BackToDashboardLink } from '../components/ui/BackToDashboardLink';
import { DetailTitleHeader } from '../components/ui/DetailTitleHeader';
import { cn } from '../lib/utils';
import { containsHangul } from '../lib/containsHangul';
import { Tag } from '../components/ui/Tag';

export const RecruitPage = () => {
  const { recruitId } = useParams();
  const recruitTitle = 'Senior Graphics Engineer';

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white p-6 sm:p-12">
      <div className="film-grain" />

      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <nav className="flex justify-between items-center">
          <BackToDashboardLink />
        </nav>

        <main className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-12 lg:grid-cols-3">
        {/* Left: Job Info */}
        <div className="lg:col-span-2 space-y-12">
          <header className="space-y-6">
            <DetailTitleHeader
              title={recruitTitle}
              size="sm"
              titleClassName={cn(
                "uppercase",
                containsHangul(recruitTitle) && "heavy-header-ko"
              )}
            />
            
            <div className="flex flex-wrap gap-4 font-mono text-xs tracking-widest uppercase">
              <Tag as="span" size="lg">해외 대기업</Tag>
              <Tag as="span" size="lg" tone="muted">FULL-TIME</Tag>
            </div>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-y border-vls-white/5">
            {[
              { icon: MapPin, label: "Location", value: "San Francisco, CA" },
              { icon: Briefcase, label: "Experience", value: "5+ Years" },
              { icon: DollarSign, label: "Salary", value: "$180k - $250k" },
              { icon: Globe, label: "Remote", value: "Hybrid" }
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-vls-white/60 uppercase tracking-widest">
                  <item.icon size={14} className="text-vls-red" />
                  <span>{item.label}</span>
                </div>
                <div className="font-display text-sm text-vls-white">{item.value}</div>
              </div>
            ))}
          </div>

          <section className="space-y-6">
            <h3 className="font-mono text-sm text-vls-white/60 tracking-[0.3em] uppercase">Job Description</h3>
            <div className="font-kr text-sm sm:text-base text-vls-white/80 leading-relaxed space-y-4">
              <p>
                차세대 그래픽스 플랫폼을 위한 고성능 렌더링 엔진을 개발할 시니어 그래픽스 엔지니어를 찾고 있습니다.
                최신 GPU 기술을 연구하고 이를 실제 제품에 적용해 수많은 사용자에게 안정적인 시각 경험을 제공하는 역할입니다.
              </p>
              <h4 className="text-vls-white font-bold pt-4">주요 업무</h4>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>실시간 렌더링 파이프라인 최적화</li>
                <li>커스텀 엔진 아키텍처 설계 및 구현</li>
                <li>GPU 프로파일링과 성능 병목 현상 해결</li>
                <li>최신 그래픽스 논문 리뷰 및 기술 프로토타이핑</li>
              </ul>
            </div>
          </section>
        </div>

        {/* Right: Apply Sidebar */}
        <aside className="space-y-8">
          <div className="bg-vls-gray border border-vls-white/10 p-8 space-y-8 sticky top-12">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div className="font-mono text-xs text-vls-white/60 uppercase tracking-widest">Deadline</div>
                <div className="font-kr text-xl font-bold text-vls-red">D-14</div>
              </div>
              <div className="h-1 bg-vls-white/5 w-full">
                <div className="h-full bg-vls-red w-2/3" />
              </div>
              <div className="flex justify-between font-mono text-xs text-vls-white/60 uppercase">
                <span>2026.04.01</span>
                <span>2026.04.30</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="font-mono text-xs text-vls-white/60 uppercase tracking-widest">Company</div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-vls-white/5 border border-vls-white/10 flex items-center justify-center font-display text-xl text-vls-red">
                  N
                </div>
                <div>
                  <div className="font-display text-lg text-vls-white">NEBULA SYSTEMS</div>
                  <div className="font-mono text-xs text-vls-white/60 uppercase tracking-widest">Tech / Gaming</div>
                </div>
              </div>
            </div>

            <button className="w-full bg-vls-red text-white py-4 font-display text-xl tracking-tighter hover:bg-white hover:text-vls-red transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(204,0,0,0.3)]">
              APPLY NOW
              <Send size={20} />
            </button>

            <div className="pt-4 text-center">
              <button className="font-mono text-xs text-vls-white/60 hover:text-vls-white transition-colors uppercase tracking-widest">
                Save for later
              </button>
            </div>
          </div>
        </aside>
        </main>
      </div>
    </div>
  );
};

