'use client';

import * as React from 'react';
import { cn } from '@/app/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, id, ...props }, ref) => {
    const textareaId = id ?? (label ? `textarea-${label.replace(/\s/g, '-').toLowerCase()}` : undefined);
    return (
      <div className={cn('w-full', className)}>
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-medium text-[#1e3372] mb-1.5">
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={cn(
            'flex min-h-[60px] w-full rounded-md border border-[#97adef] px-3 py-2 text-sm transition-colors',
            'placeholder:text-gray-400 placeholder:text-[0.9rem]',
            'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#97adef] focus-visible:ring-offset-0',
            'disabled:cursor-not-allowed disabled:opacity-50 resize-y'
          )}
          {...props}
        />
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
