import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface ButtonProps {
  variant?: 'primary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ButtonProps) => {
  const variants = {
    primary: "bg-vls-red text-vls-white hover:bg-white hover:text-vls-red shadow-[0_0_20px_rgba(204,0,0,0.3)]",
    outline: "border border-vls-white/20 text-vls-white hover:bg-vls-white/10"
  };

  const sizes = {
    sm: "px-4 py-2 text-[10px]",
    md: "px-8 py-4 text-sm sm:text-base",
    lg: "px-10 py-5 text-xl sm:text-2xl"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(
        "font-display tracking-tighter uppercase transition-all duration-300 active:scale-95",
        variants[variant],
        sizes[size],
        props.disabled && "cursor-not-allowed opacity-45 hover:bg-vls-red hover:text-vls-white active:scale-100",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};
