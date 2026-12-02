import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  badge?: React.ReactNode;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {badge && (
        <div className={cn('flex items-center gap-2 mb-3 sm:mb-4', align === 'center' ? 'justify-center' : 'justify-start')}>
          {badge}
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-950 tracking-tight leading-[1.2]">
        {title}
      </h2>
      {subtitle && (
        <p className={cn('text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl pt-2.5', align === 'center' ? 'mx-auto' : '')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
