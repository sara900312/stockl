import React from 'react';
import { Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export const EmptyState: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 px-6 text-center">
      <div className="mb-4 rounded-full bg-accent p-4">
        <Package className="h-10 w-10 text-accent-foreground" />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-foreground">No products found</h3>
      <p className="mb-6 max-w-sm text-muted-foreground">
        Start building your inventory by adding your first product, or adjust your filters to see existing items.
      </p>
      <Button onClick={() => navigate('/add-product')}>
        Add Your First Product
      </Button>
    </div>
  );
};
