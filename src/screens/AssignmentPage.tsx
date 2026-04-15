import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Logo } from '../components/ui/Logo';
import { Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { BackToDashboardLink } from '../components/ui/BackToDashboardLink';
import { DetailTitleHeader } from '../components/ui/DetailTitleHeader';
import { cn } from '../lib/utils';
import { containsHangul } from '../lib/containsHangul';
import { Tag } from '../components/ui/Tag';

export const AssignmentPage = () => {
  const { assignmentId } = useParams();
  const [isDragging, setIsDragging] = React.useState(false);
  const [file, setFile] = React.useState<File | null>(null);
  const assignmentTitle = 'Ray Tracing Implementation';

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white p-6 sm:p-12">
      <div className="film-grain" />

      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <nav className="flex justify-between items-center">
          <BackToDashboardLink />
        </nav>

        <main className="mx-auto w-full max-w-4xl space-y-12">
        {/* Assignment Header */}
        <header className="space-y-6">
            <DetailTitleHeader
              title={assignmentTitle}
              size="sm"
              titleClassName={cn(
              "uppercase",
              containsHangul(assignmentTitle) && "heavy-header-ko"
            )}
            />
          
          <div className="flex items-center gap-4">
            <Tag as="span" size="lg">GRAPHICS</Tag>
            <div className="flex items-center gap-2 font-kr text-sm font-bold text-vls-red">
              <AlertCircle size={18} />
              <span>D-5 (Due: 2026.04.18 23:59)</span>
            </div>
          </div>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-10">
            <section className="space-y-4">
              <h3 className="font-mono text-sm text-vls-white/60 tracking-[0.3em] uppercase">Assignment Detail</h3>
              <p className="font-kr text-sm sm:text-base text-vls-white/80 leading-relaxed">
                Implement a basic Whitted-style ray tracer with reflection and refraction. 
                Your implementation should support spheres and triangles, and include a simple Phong lighting model.
                The final output should be rendered at 1080p resolution.
              </p>
            </section>

            <section className="space-y-4">
              <h3 className="font-mono text-sm text-vls-white/60 tracking-[0.3em] uppercase">Submission Requirements</h3>
              <ul className="space-y-3">
                {[
                  "Complete source code in C++ (standard library only)",
                  "4 rendered images showcasing different materials",
                  "A brief technical report (PDF)",
                  "README file with build instructions"
                ].map((req, i) => (
                  <li key={i} className="flex items-start gap-3 font-kr text-sm text-vls-white/70">
                    <div className="flex flex-col gap-2 pt-0.5">
                      <div className="w-1 h-1 rounded-full bg-vls-red" />
                    </div>
                    {req}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right: Upload Area */}
          <div className="space-y-6">
            <h3 className="font-mono text-sm text-vls-white/60 tracking-[0.3em] uppercase">Submit Work</h3>
            
            <div 
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={cn(
                "border-2 border-dashed p-8 flex flex-col items-center justify-center text-center space-y-4 transition-all duration-300 aspect-square",
                isDragging ? "border-vls-red bg-vls-red/5" : "border-vls-white/10 bg-vls-gray hover:border-vls-white/20",
                file ? "border-vls-red/50" : ""
              )}
            >
              {file ? (
                <>
                  <CheckCircle2 size={48} className="text-vls-red animate-bounce" />
                  <div className="space-y-1">
                    <div className="font-display text-sm text-vls-white truncate max-w-[200px]">{file.name}</div>
                    <div className="font-mono text-xs text-vls-white/60">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                  </div>
                  <button 
                    onClick={() => setFile(null)}
                    className="font-mono text-xs font-medium text-vls-red hover:underline uppercase tracking-widest"
                  >
                    Remove File
                  </button>
                </>
              ) : (
                <>
                  <Upload size={48} className="text-vls-white/10" />
                  <div className="space-y-2">
                    <div className="font-display text-sm text-vls-white">DRAG & DROP ARCHIVE</div>
                    <div className="font-mono text-xs text-vls-white/60 uppercase tracking-widest">or click to browse</div>
                  </div>
                </>
              )}
            </div>

            <button 
              disabled={!file}
              className={cn(
                "w-full py-4 font-display text-lg tracking-tighter transition-all duration-300",
                file 
                  ? "bg-vls-red text-white hover:bg-white hover:text-vls-red shadow-[0_0_20px_rgba(204,0,0,0.3)]" 
                  : "bg-vls-white/5 text-vls-white/20 cursor-not-allowed"
              )}
            >
              FINALIZE SUBMISSION
            </button>
          </div>
          </div>
        </main>
      </div>
    </div>
  );
};
