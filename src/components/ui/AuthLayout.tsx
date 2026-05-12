import React from 'react';
import { motion } from 'motion/react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white flex items-center justify-center p-4 overflow-hidden relative">
      <div className="film-grain" />
      
      <div className="flex w-full max-w-[320px] flex-col gap-6 sm:max-w-sm sm:gap-8 relative z-10">
        <header className="flex flex-col gap-1 text-center sm:gap-2">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="heavy-header text-4xl sm:text-6xl tracking-tighter"
          >
            {title}
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 sm:gap-3 justify-center"
          >
            <div className="h-px w-4 sm:w-6 bg-vls-white/20" />
            <span className="font-display text-[8px] sm:text-xs text-vls-red italic tracking-[0.2em] uppercase">
              {subtitle}
            </span>
            <div className="h-px w-4 sm:w-6 bg-vls-white/20" />
          </motion.div>
        </header>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-5 bg-vls-gray border border-vls-white/10 p-5 shadow-2xl sm:gap-6 sm:p-8"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};
