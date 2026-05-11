import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { EmblaRail } from '../../components/ui/EmblaRail';
import { Tag } from '../../components/ui/Tag';
import { NEWS_CATEGORIES } from '../../lib/categories';
import { containsHangul } from '../../lib/containsHangul';
import { cn } from '../../lib/utils';

type NewsSectionProps = {
  news: any[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  preventNativeDrag: (e: React.DragEvent<HTMLElement>) => void;
};

export const NewsSection = ({
  news,
  selectedCategory,
  setSelectedCategory,
  preventNativeDrag,
}: NewsSectionProps) => (
  <section className="order-2 flex w-full flex-col gap-8">
    <div className="flex items-baseline gap-4">
      <h2 className="heavy-header text-3xl sm:text-6xl text-vls-white tracking-tighter">NEWS</h2>
      <div className="h-px flex-1 bg-vls-white/10" />
    </div>

    {/* Categories */}
    <div className="flex flex-wrap gap-2 sm:gap-4 font-kr text-xs sm:text-sm tracking-tight font-medium">
      {NEWS_CATEGORIES.map((cat) => (
        <Tag
          key={cat}
          size="lg"
          onClick={() => setSelectedCategory(cat)}
          active={selectedCategory === cat}
        >
          {cat}
        </Tag>
      ))}
    </div>

    {/* News Cards - Draggable Horizontal Scroll */}
    <EmblaRail className="gap-6 pb-8" slideClassName="basis-auto" fullBleed>
      {news.map((item, i) => (
        <Link
          to={`/news/${i+100}`}
          state={{ item }}
          key={`${item.title}-${i}`}
          draggable={false}
          onDragStart={preventNativeDrag}
          className="block"
        >
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="w-[240px] sm:w-[300px] aspect-[3/4.5] bg-vls-gray border border-vls-white/10 overflow-hidden group/card hover:border-vls-red/50 transition-colors h-full"
          >
            <div className="h-[35%] overflow-hidden relative">
              <img 
                src={item.thumbnail} 
                alt={item.title} 
                draggable={false}
                onDragStart={preventNativeDrag}
                className="w-full h-full object-cover group-hover/card:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-vls-gray to-transparent" />
            </div>
            <div className="p-5 flex h-[65%] flex-col justify-between">
              <div className="flex flex-col gap-3">
                <div className="font-mono text-xs text-vls-white/60 tracking-widest uppercase">
                  {item.timestamp}
                </div>
                <h4 className={cn(
                  "font-display text-base sm:text-lg leading-tight tracking-tight line-clamp-2 group-hover/card:text-vls-red transition-colors",
                  containsHangul(item.title) && "display-ko-fallback"
                )}>
                  {item.title}
                </h4>
                <div className="flex">
                  <Tag as="span" size="sm">{item.tag}</Tag>
                </div>
                <p className="font-sans text-xs text-vls-white/60 leading-relaxed line-clamp-3">
                  {item.summary}
                </p>
              </div>
              <div className="pt-4 flex justify-end">
                <div className="w-8 h-px bg-vls-white/20 transition-all group-hover/card:w-12 group-hover/card:bg-vls-red" />
              </div>
            </div>
          </motion.div>
        </Link>
      ))}
    </EmblaRail>
  </section>
);
