import React from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  rightElement?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, rightElement, ...props }, ref) => {
    return (
      <div className="flex w-full flex-col gap-2">
        <label className="block font-mono text-[11px] text-vls-red font-extrabold tracking-[0.3em] uppercase">
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            className={cn(
              "w-full bg-vls-gray border border-vls-white/10 px-4 py-2.5 text-vls-white font-mono text-xs transition-all duration-200 focus:border-vls-red focus:ring-1 focus:ring-vls-red outline-none placeholder:text-vls-white/20",
              rightElement && "pr-11",
              error && "border-vls-red",
              className
            )}
            {...props}
          />
          {rightElement && (
            <div className="absolute inset-y-0 right-0 flex items-center px-3">
              {rightElement}
            </div>
          )}
        </div>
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
