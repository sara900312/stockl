import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { Product, getStockStatus } from '@/types/product';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface LowStockListProps {
  products: Product[];
}

export const LowStockList: React.FC<LowStockListProps> = ({ products }) => {
  const navigate = useNavigate();
  const lowStockItems = products
    .filter(p => getStockStatus(p.quantity) !== 'in-stock')
    .slice(0, 5);

  if (lowStockItems.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Stock Alerts</h3>
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="mb-3 rounded-full bg-emerald-100 p-3">
            <AlertTriangle className="h-6 w-6 text-emerald-600" />
          </div>
          <p className="text-sm text-muted-foreground">All products are well stocked!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Stock Alerts</h3>
        <Badge variant="destructive" className="font-medium">
          {lowStockItems.length} items
        </Badge>
      </div>
      <div className="space-y-3">
        {lowStockItems.map((product) => {
          const status = getStockStatus(product.quantity);
          return (
            <div
              key={product.id}
              className="flex items-center justify-between rounded-lg border border-border bg-background p-3 transition-colors hover:bg-accent/50"
            >
              <div className="flex items-center gap-3">
                <div className={`h-2 w-2 rounded-full ${status === 'out-of-stock' ? 'bg-destructive' : 'bg-amber-500'}`} />
                <div>
                  <p className="text-sm font-medium text-foreground">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.category} • {product.size}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-semibold ${status === 'out-of-stock' ? 'text-destructive' : 'text-amber-600'}`}>
                  {product.quantity} left
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <Button
        variant="ghost"
        className="mt-4 w-full gap-2"
        onClick={() => navigate('/products')}
      >
        View all products
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
};
