import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  variant?: 'default' | 'warning' | 'danger' | 'success';
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  description,
  variant = 'default',
}) => {
  const variantStyles = {
    default: 'bg-card border-border',
    warning: 'bg-card border-l-4 border-l-amber-500 border-t-border border-r-border border-b-border',
    danger: 'bg-card border-l-4 border-l-destructive border-t-border border-r-border border-b-border',
    success: 'bg-card border-l-4 border-l-emerald-500 border-t-border border-r-border border-b-border',
  };

  const iconStyles = {
    default: 'bg-accent text-accent-foreground',
    warning: 'bg-amber-100 text-amber-600',
    danger: 'bg-red-100 text-destructive',
    success: 'bg-emerald-100 text-emerald-600',
  };

  return (
    <div className={cn('rounded-xl border p-6 shadow-sm transition-all duration-200 hover:shadow-md', variantStyles[variant])}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        <div className={cn('rounded-lg p-3', iconStyles[variant])}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
};
