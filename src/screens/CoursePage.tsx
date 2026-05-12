import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Logo } from '../components/ui/Logo';
import { Calendar, BookOpen, Clock, ChevronRight } from 'lucide-react';
import { BackToDashboardLink } from '../components/ui/BackToDashboardLink';
import { DetailTitleHeader } from '../components/ui/DetailTitleHeader';
import { cn } from '../lib/utils';
import { containsHangul } from '../lib/containsHangul';
import { Tag } from '../components/ui/Tag';
import { courseCatalog, getAssignmentsForCourse } from '../lib/pointerProfiles';

export const CoursePage = () => {
  const { courseId } = useParams();
  const resolvedCourseId = courseId ?? '';
  const course = courseCatalog[resolvedCourseId];
  const assignments = React.useMemo(() => getAssignmentsForCourse(resolvedCourseId), [resolvedCourseId]);
  const courseTitle = course?.title ?? courseId?.replace(/-/g, ' ') ?? '';

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white p-6 sm:p-12">
      <div className="film-grain" />

      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <nav className="flex justify-between items-center">
          <BackToDashboardLink />
        </nav>

        <main className="space-y-12">
        {/* Course Header */}
        <header className="space-y-4">
          <DetailTitleHeader
            title={courseTitle}
            size="lg"
            titleClassName={cn(
              "uppercase",
              containsHangul(courseTitle) && "heavy-header-ko"
            )}
          />
          <div className="flex flex-wrap gap-6 font-mono text-xs text-vls-white/60 tracking-widest uppercase">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-vls-red" />
              <span>{course?.semester ?? 'Pointer Archive'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-vls-red" />
              <span>{course?.schedule ?? 'Self-paced'}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={16} className="text-vls-red" />
              <span>{course?.credits ?? 3} Credits</span>
            </div>
          </div>
          {course && (
            <p className="max-w-3xl font-kr text-sm text-vls-white/60 leading-relaxed">
              {course.owner}의 {course.subject} 경로 중 <span className="text-vls-white">{course.title}</span> 단계입니다. {course.description}
            </p>
          )}
        </header>

        {/* Assignments List */}
        <section className="space-y-8">
          <div className="flex items-baseline gap-4">
            <h2 className="heavy-header text-2xl sm:text-4xl text-vls-white tracking-tighter">ASSIGNMENTS</h2>
            <div className="h-px flex-1 bg-vls-white/10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assignments.map((item, i) => (
              <Link to={`/assignment/${item.id}`} key={item.id}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-vls-gray border border-vls-white/10 p-6 space-y-4 group hover:border-vls-red/50 transition-colors relative h-full flex flex-col"
                >
                  <div className="flex justify-between items-start">
                    <Tag as="span" size="sm">
                      {item.subject}
                    </Tag>
                    <div className="font-kr text-xs font-bold text-vls-red tracking-tight">
                      {item.dDay}
                    </div>
                  </div>
                  
                  <h3 className="font-display text-lg tracking-tight group-hover:text-vls-red transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="font-kr text-xs text-vls-white/60 leading-relaxed line-clamp-2">
                    {item.detail}
                  </p>

                  <div className="mt-auto pt-6 flex justify-between items-center">
                    <span className="font-mono text-xs text-vls-white/60 uppercase tracking-widest">View Details</span>
                    <ChevronRight size={18} className="text-vls-white/60 group-hover:text-vls-red group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
        </main>
      </div>
    </div>
  );
};
