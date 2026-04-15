import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { containsHangul } from '../../lib/containsHangul';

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

const getNodeHref = (title: string) => `/course/${title.toLowerCase().replace(/\s+/g, '-')}`;

const TreeCard = ({ node }: { node: KnowledgeTreeNode }) => (
  <Link to={getNodeHref(node.title)} draggable={false}>
    <div
      className={cn(
        'w-56 py-2 px-4 border text-left transition-all duration-500',
        getNodeClasses(node.status),
      )}
    >
      <div className="pl-2 flex flex-col gap-1.5">
        <div className="font-mono text-[10px] font-bold text-vls-white/60 leading-none">{node.date}</div>
        <span className={cn(
          "block font-display text-sm tracking-tight",
          containsHangul(node.title) && "display-ko-fallback"
        )}>{node.title}</span>
      </div>
    </div>
  </Link>
);

export const KnowledgeTreeGroup = ({ node, className }: { node: KnowledgeTreeNode; className?: string }) => {
  return (
    <div className={cn('flex flex-col items-start', className)}>
      <div className="w-px h-2 bg-vls-white/20 translate-x-8" />
      <TreeCard node={node} />

      {node.children && node.children.length > 0 && (
        <>
          <div className="w-px h-2 bg-vls-white/20 translate-x-8" />
          <div className="flex gap-4 relative pl-4">
            <div className="absolute top-0 left-4 right-0 h-px bg-vls-white/20" />
            {node.children.map((child) => (
              <div key={`${node.title}-${child.title}`} className="flex flex-col items-start">
                <div className="w-px h-2 bg-vls-white/20 translate-x-4" />
                <TreeCard node={child} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
