import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Package, Search, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const QuickActions: React.FC = () => {
  const navigate = useNavigate();

  const actions = [
    { icon: PlusCircle, label: 'Add Product', onClick: () => navigate('/add-product'), variant: 'default' as const },
    { icon: Package, label: 'View Stock', onClick: () => navigate('/products'), variant: 'outline' as const },
    { icon: Search, label: 'Search', onClick: () => navigate('/products'), variant: 'outline' as const },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-foreground">Quick Actions</h3>
      <div className="flex flex-wrap gap-3">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant={action.variant}
            onClick={action.onClick}
            className="gap-2"
          >
            <action.icon className="h-4 w-4" />
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
};
