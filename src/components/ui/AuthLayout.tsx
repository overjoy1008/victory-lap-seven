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
      
      <div className="w-full max-w-[320px] sm:max-w-sm relative z-10 space-y-6 sm:space-y-8">
        <header className="text-center space-y-1 sm:space-y-2">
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
          className="bg-vls-gray border border-vls-white/10 p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-2xl"
        >
          {children}
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-1 bg-vls-red/20 overflow-hidden">
        <motion.div 
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-1/3 h-full bg-vls-red shadow-[0_0_10px_#CC0000]"
        />
      </div>
    </div>
  );
};
