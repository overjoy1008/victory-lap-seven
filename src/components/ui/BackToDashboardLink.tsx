import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export const BackToDashboardLink = () => {
  return (
    <Link to="/dashboard" className="flex items-center gap-2 text-vls-white/70 hover:text-vls-red transition-colors group">
      <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
      <span className="font-mono text-xs tracking-widest uppercase">Back to Dashboard</span>
    </Link>
  );
};
