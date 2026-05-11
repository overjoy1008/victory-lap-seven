import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { EmblaRail } from '../../components/ui/EmblaRail';
import { Tag } from '../../components/ui/Tag';
import { ASSIGNMENT_CATEGORIES } from '../../lib/categories';
import { containsHangul } from '../../lib/containsHangul';
import { cn } from '../../lib/utils';

type AssignmentsSectionProps = {
  assignments: any[];
  selectedAssignmentCategory: string;
  setSelectedAssignmentCategory: (category: string) => void;
  preventNativeDrag: (e: React.DragEvent<HTMLElement>) => void;
};

export const AssignmentsSection = ({
  assignments,
  selectedAssignmentCategory,
  setSelectedAssignmentCategory,
  preventNativeDrag,
}: AssignmentsSectionProps) => (
  <section className="flex w-full flex-col gap-8">
    <div className="flex items-baseline gap-4">
      <h2 className="heavy-header text-4xl sm:text-6xl text-vls-white tracking-tighter">ASSIGNMENTS</h2>
      <div className="h-px flex-1 bg-vls-white/10" />
    </div>

    {/* Categories */}
    <div className="flex flex-wrap gap-2 sm:gap-4 font-kr text-xs sm:text-sm tracking-tight font-medium">
      {ASSIGNMENT_CATEGORIES.map((cat) => (
        <Tag
          key={cat}
          size="lg"
          onClick={() => setSelectedAssignmentCategory(cat)}
          active={selectedAssignmentCategory === cat}
        >
          {cat}
        </Tag>
      ))}
    </div>

    {/* Assignment Cards - Draggable Horizontal Scroll */}
    <EmblaRail className="gap-6 pb-8" slideClassName="basis-auto" fullBleed>
        {assignments.map((item, i) => (
          <Link
            to={`/assignment/${i+100}`}
            key={`${item.title}-${i}`}
            draggable={false}
            onDragStart={preventNativeDrag}
            className="block"
          >
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="w-[280px] sm:w-[340px] bg-vls-gray border border-vls-white/10 p-5 flex flex-col justify-between group/assignment hover:border-vls-red/50 transition-colors relative h-full"
            >
              <div className="flex flex-col gap-4">
                {/* Header: Subject & Title */}
                <div className="flex items-start gap-3">
                  <Tag as="span" size="sm" className="flex-shrink-0">{item.subject}</Tag>
                  <h4 className={cn(
                    "font-display text-sm sm:text-base leading-tight tracking-tight text-vls-white group-hover/assignment:text-vls-red transition-colors",
                    containsHangul(item.title) && "display-ko-fallback"
                  )}>
                    {item.title}
                  </h4>
                </div>

                {/* D-Day */}
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-vls-red animate-pulse" />
                  <span className="font-kr text-xs font-bold text-vls-red tracking-tight">
                    {item.dDay}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="font-mono text-xs text-vls-white/60 tracking-widest uppercase">DETAIL</div>
                    <p className="font-kr text-xs text-vls-white/70 leading-relaxed line-clamp-2">
                      {item.detail}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="font-mono text-xs text-vls-white/60 tracking-widest uppercase">SUBMISSION</div>
                    <p className="font-kr text-xs text-vls-white/70 leading-relaxed line-clamp-2">
                      {item.submission}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative element */}
              <div className="pt-4 flex justify-between items-center">
                <div className="font-mono text-[10px] text-vls-white/50 tracking-tighter">VLS_ASSIGNMENT_ID: {i+100}</div>
                <div className="w-8 h-px bg-vls-white/10 group-hover/assignment:w-12 group-hover/assignment:bg-vls-red transition-all" />
              </div>
            </motion.div>
          </Link>
        ))}
    </EmblaRail>
  </section>
);
