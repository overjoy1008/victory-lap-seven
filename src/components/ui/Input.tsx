import React from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        <label className="block font-mono text-[10px] text-vls-red font-bold tracking-[0.3em] uppercase">
          {label}
        </label>
        <input
          ref={ref}
          className={cn(
            "w-full bg-vls-gray border border-vls-white/10 px-4 py-2.5 text-vls-white font-mono text-xs transition-all duration-200 focus:border-vls-red focus:ring-1 focus:ring-vls-red outline-none placeholder:text-vls-white/20",
            error && "border-vls-red",
            className
          )}
          {...props}
        />
        {error && (
          <span className="block font-mono text-[9px] text-vls-red uppercase tracking-tighter">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
