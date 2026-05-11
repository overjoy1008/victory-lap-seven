import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { EmblaRail } from '../../components/ui/EmblaRail';
import { Tag } from '../../components/ui/Tag';
import { RECRUIT_CATEGORIES } from '../../lib/categories';
import { containsHangul } from '../../lib/containsHangul';
import { cn } from '../../lib/utils';

type RecruitSectionProps = {
  recruitColumns: any[][];
  selectedRecruitCategory: string;
  setSelectedRecruitCategory: (category: string) => void;
  preventNativeDrag: (e: React.DragEvent<HTMLElement>) => void;
};

export const RecruitSection = ({
  recruitColumns,
  selectedRecruitCategory,
  setSelectedRecruitCategory,
  preventNativeDrag,
}: RecruitSectionProps) => (
  <section className="order-3 flex w-full flex-col gap-8">
    <div className="flex items-baseline gap-4">
      <h2 className="heavy-header text-3xl sm:text-6xl text-vls-white tracking-tighter">RECRUIT</h2>
      <div className="h-px flex-1 bg-vls-white/10" />
    </div>

    {/* Categories */}
    <div className="flex flex-wrap gap-2 sm:gap-4 font-kr text-xs sm:text-sm tracking-tight font-medium">
      {RECRUIT_CATEGORIES.map((cat) => (
        <Tag
          key={cat}
          size="lg"
          onClick={() => setSelectedRecruitCategory(cat)}
          active={selectedRecruitCategory === cat}
        >
          {cat}
        </Tag>
      ))}
    </div>

    {/* Recruit Cards - 2 Row Draggable Horizontal Scroll */}
    <EmblaRail className="gap-6 pb-8" slideClassName="basis-auto" fullBleed>
      {recruitColumns.map((column, columnIndex) => (
        <div key={columnIndex} className="flex w-[300px] sm:w-[400px] flex-col gap-6">
          {column.map((item, itemIndex) => (
              <Link
                to={`/recruit/${columnIndex * 2 + itemIndex + 100}`}
                key={`${item.company}-${columnIndex}-${itemIndex}`}
                draggable={false}
                onDragStart={preventNativeDrag}
                className="block"
              >
                <motion.div 
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (columnIndex * 2 + itemIndex) * 0.05 }}
                  className="aspect-[3/1] bg-vls-gray border border-vls-white/10 p-5 flex flex-col justify-between group/recruit hover:border-vls-red/50 transition-colors relative"
                >
                    {/* Top Dates & Timeline */}
                    <div className="space-y-3">
                      <div className="flex justify-between font-kr text-[10px] sm:text-xs text-vls-white/40 tracking-tight">
                        <span>{item.startDate}</span>
                        <span>{item.endDate}</span>
                      </div>
                      <div className="relative h-7 w-full">
                        <div className="absolute left-0 right-0 top-0 h-px bg-vls-white/10" />
                        <div
                          className="absolute top-0 z-10 flex -translate-x-1/2 flex-col items-center"
                          style={{ left: `${item.progress}%` }}
                        >
                          <div className="h-2 w-2 -translate-y-1/2 rounded-full bg-vls-red shadow-[0_0_10px_rgba(204,0,0,0.8)]" />
                          <div className="pt-0.5 font-kr text-[10px] sm:text-xs font-bold text-vls-red tracking-tight leading-none">
                            {item.dDay}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Info */}
                    <div className="flex justify-between items-end">
                      <div className="flex flex-col gap-1">
                        <div className={cn(
                          "font-display text-lg tracking-tight text-vls-white group-hover/recruit:text-vls-red transition-colors",
                          containsHangul(item.company) && "display-ko-fallback"
                        )}>
                          {item.company}
                        </div>
                        <div className="font-kr text-xs sm:text-sm text-vls-white/40">
                          {item.position}
                        </div>
                      </div>
                      <button className="bg-vls-red text-white font-kr text-[10px] sm:text-xs px-4 py-1.5 flex items-center gap-1 whitespace-nowrap hover:bg-white hover:text-vls-red transition-all font-bold">
                        지원하기<ChevronRight size={12} />
                      </button>
                    </div>
                </motion.div>
              </Link>
          ))}
        </div>
      ))}
    </EmblaRail>
  </section>
);
