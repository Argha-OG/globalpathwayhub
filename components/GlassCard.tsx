import React from 'react';
import { cn } from '@/lib/utils';

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {}

const GlassCard: React.FC<GlassCardProps> = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        'bg-white border border-[#E7E5E4] rounded-xl shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-all duration-200 hover:border-[#A7F3D0] hover:shadow-[0_12px_28px_-10px_rgba(17,24,39,0.1)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
