import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Logo = ({ size = 'lg', className }: LogoProps) => {
  const sizes = {
    sm: {
      header: "text-2xl",
      viiRight: "right-[-0.38em]",
      viiBottom: "bottom-[-0.02em]"
    },
    md: {
      header: "text-4xl sm:text-5xl",
      viiRight: "right-[-0.41em]",
      viiBottom: "bottom-[-0.03em]"
    },
    lg: {
      header: "text-5xl sm:text-7xl md:text-8xl",
      viiRight: "right-[-0.43em]",
      viiBottom: "bottom-[-0.04em]"
    },
    xl: {
      header: "text-4xl sm:text-7xl md:text-8xl lg:text-9xl",
      viiRight: "right-[-0.45em]",
      viiBottom: "bottom-[-0.05em]"
    }
  };

  const currentSize = sizes[size];

  return (
    <div className={cn("relative inline-flex items-center justify-center", currentSize.header, className)}>
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="heavy-header whitespace-nowrap relative z-10"
      >
        VICTORY LAP
      </motion.h1>
      <motion.span 
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
        className={cn(
          "absolute text-vls-red font-roman z-0 select-none pointer-events-none",
          currentSize.viiRight,
          currentSize.viiBottom
        )}
        style={{ 
          fontSize: '1.3em',
          fontWeight: 200,
          lineHeight: 1,
          letterSpacing: '-0.2em'
        }}
      >
        VII
      </motion.span>
    </div>
  );
};
