'use client';

import * as React from 'react';
import { cn } from '@/app/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, id, ...props }, ref) => {
    const inputId = id ?? (label ? `input-${label.replace(/\s/g, '-').toLowerCase()}` : undefined);
    return (
      <div className={cn('w-full', className)}>
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-[#1e3372] mb-1.5">
            {label}
          </label>
        )}
        <input
          type={type}
          id={inputId}
          className={cn(
            'flex h-9 w-full rounded-md border border-[#97adef] px-3 py-1 text-sm transition-colors',
            'placeholder:text-gray-400 placeholder:text-[0.9rem]',
            'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#97adef] focus-visible:ring-offset-0',
            'disabled:cursor-not-allowed disabled:opacity-50'
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };
