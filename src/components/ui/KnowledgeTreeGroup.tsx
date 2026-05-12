import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, FileText, Folder, FolderOpen } from 'lucide-react';
import { cn } from '../../lib/utils';
import { containsHangul } from '../../lib/containsHangul';
import { getCourseId } from '../../lib/pointerProfiles';

export type KnowledgeTreeNode = {
  title: string;
  date: string;
  status: 'completed' | 'current' | 'pending';
  children?: KnowledgeTreeNode[];
};

const getNodeClasses = (status: KnowledgeTreeNode['status']) => {
  if (status === 'completed') {
    return 'bg-vls-white/5 border-vls-white/20 text-vls-white/20';
  }

  if (status === 'current') {
    return 'bg-vls-red/10 border-vls-red text-vls-red shadow-[0_0_15px_rgba(204,0,0,0.3)]';
  }

  return 'bg-vls-gray border-vls-white/10 text-vls-white/60 hover:border-vls-red/50';
};

const getNodeHref = (title: string) => `/course/${getCourseId(title)}`;

const TreeRow = ({ node, depth = 0 }: { node: KnowledgeTreeNode; depth?: number }) => {
  const hasChildren = Boolean(node.children?.length);
  const [open, setOpen] = React.useState(true);
  const Icon = hasChildren ? (open ? FolderOpen : Folder) : FileText;

  return (
    <div className="relative">
      <div
        className="grid grid-cols-[auto_minmax(0,1fr)] items-stretch gap-2"
        style={{ paddingLeft: `${depth * 1.25}rem` }}
      >
        <div className="flex w-5 flex-col items-center">
          {depth > 0 && <div className="h-1/2 w-px bg-vls-white/15" />}
          {hasChildren ? (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-5 w-5 items-center justify-center border border-vls-white/10 bg-vls-black text-vls-white/50 transition-colors hover:border-vls-red hover:text-vls-red"
              aria-label={open ? `Collapse ${node.title}` : `Expand ${node.title}`}
            >
              <ChevronDown
                size={12}
                className={cn("transition-transform", !open && "-rotate-90")}
              />
            </button>
          ) : (
            <div className="mt-2 h-1.5 w-1.5 bg-vls-white/20" />
          )}
          {depth > 0 && <div className="min-h-3 flex-1 w-px bg-vls-white/15" />}
        </div>

        <Link to={getNodeHref(node.title)} draggable={false} className="group/tree-row block min-w-0">
          <div
            className={cn(
              'min-h-14 border px-4 py-3 text-left transition-all duration-300',
              'flex items-center gap-3',
              getNodeClasses(node.status),
            )}
          >
            <Icon size={18} className="flex-none opacity-80 transition-colors group-hover/tree-row:text-vls-red" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="font-mono text-[10px] font-bold text-vls-white/60 leading-none">{node.date}</div>
              <span className={cn(
                "block truncate font-display text-sm tracking-tight transition-colors group-hover/tree-row:text-vls-red",
                containsHangul(node.title) && "display-ko-fallback"
              )}>{node.title}</span>
            </div>
          </div>
        </Link>
      </div>

      {hasChildren && open && (
        <div className="mt-2 flex flex-col gap-2">
          {node.children?.map((child) => (
            <TreeRow key={`${node.title}-${child.title}`} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const KnowledgeTreeGroup = ({ node, className }: { node: KnowledgeTreeNode; className?: string }) => {
  return (
    <div className={cn('w-full min-w-0', className)}>
      <TreeRow node={node} />
    </div>
  );
};
