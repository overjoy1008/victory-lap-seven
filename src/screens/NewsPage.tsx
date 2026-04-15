import React from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { Calendar, Share2, ExternalLink } from 'lucide-react';
import { BackToDashboardLink } from '../components/ui/BackToDashboardLink';
import { DetailTitleHeader } from '../components/ui/DetailTitleHeader';
import { cn } from '../lib/utils';
import { containsHangul } from '../lib/containsHangul';
import { Tag } from '../components/ui/Tag';

type NewsItem = {
  title: string;
  summary: string;
  thumbnail: string;
  tag: string;
  timestamp: string;
  link?: string;
};

const FALLBACK_NEWS: NewsItem = {
  title: 'NEWS ARTICLE',
  summary: '기사 데이터를 불러오지 못했습니다.',
  thumbnail: 'https://picsum.photos/seed/news-fallback/1200/675',
  tag: 'NEWS',
  timestamp: '',
  link: '#',
};

export const NewsPage = () => {
  const { newsId } = useParams();
  const location = useLocation();
  const locationState = location.state as { item?: NewsItem } | null;

  const [article, setArticle] = React.useState<NewsItem>(() => {
    if (locationState?.item) {
      return locationState.item;
    }

    if (typeof window === 'undefined') {
      return FALLBACK_NEWS;
    }

    const storedNews = sessionStorage.getItem('dashboardNews');
    if (!storedNews) {
      return FALLBACK_NEWS;
    }

    try {
      const parsedNews = JSON.parse(storedNews) as NewsItem[];
      const index = Math.max(0, Number(newsId ?? '100') - 100);
      return parsedNews[index] ?? FALLBACK_NEWS;
    } catch {
      return FALLBACK_NEWS;
    }
  });

  React.useEffect(() => {
    if (locationState?.item) {
      setArticle(locationState.item);
    }
  }, [locationState]);

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white p-6 sm:p-12">
      <div className="film-grain" />

      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <nav className="flex justify-between items-center">
          <BackToDashboardLink />
        </nav>

        <main className="mx-auto w-full max-w-4xl space-y-12">
        <header className="space-y-6">
          <DetailTitleHeader
            title={article.title}
            size="sm"
            titleClassName={cn(
              containsHangul(article.title) && "heavy-header-ko"
            )}
          />
          
          <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-vls-white/60 tracking-widest uppercase">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-vls-red" />
              <span>{article.timestamp || '2026.04.15 09:00'}</span>
            </div>
            <Tag as="span" size="lg">{article.tag}</Tag>
            <div className="flex items-center gap-4 ml-auto">
              <button className="hover:text-vls-red transition-colors"><Share2 size={18} /></button>
              <a
                href={article.link || '#'}
                target="_blank"
                rel="noreferrer"
                className="hover:text-vls-red transition-colors"
              >
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </header>

        <div className="aspect-video w-full bg-vls-gray border border-vls-white/10 overflow-hidden relative group">
          <img 
            src={article.thumbnail}
            alt={article.title}
            className="w-full h-full object-cover transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vls-black/60 to-transparent" />
        </div>

        <article className="space-y-8">
          <div className="font-kr text-base sm:text-lg text-vls-white/80 leading-relaxed space-y-6">
            <p>{article.summary}</p>
            <p>
              이 페이지는 현재 대시보드 뉴스 카드와 같은 데이터 소스를 공유하도록 연결되어 있습니다.
              임시 예시 기사 단계에서는 카드에서 보이는 제목, 태그, 시각, 썸네일, 요약이 상세 페이지에도 그대로 반영됩니다.
            </p>
            <p>
              이후 네이버 API나 실제 크롤링 데이터로 전환할 때도 같은 구조를 재사용하면 목록과 상세가 어긋나지 않게 유지할 수 있습니다.
            </p>
          </div>

          <div className="flex gap-2 pt-8">
            {[`#${article.tag}`, '#DailyBrief', '#NaverStyle', '#MockArticle'].map((tag) => (
              <Tag key={tag} as="span" size="lg" tone="muted">
                {tag}
              </Tag>
            ))}
          </div>
        </article>
        </main>
      </div>
    </div>
  );
};
