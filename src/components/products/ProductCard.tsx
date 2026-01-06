import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash2, Eye, Package } from 'lucide-react';
import { Product, getStockStatus, COLORS } from '@/types/product';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onDelete }) => {
  const navigate = useNavigate();
  const stockStatus = getStockStatus(product.quantity);
  const colorData = COLORS.find(c => c.name === product.color);

  const statusStyles = {
    'in-stock': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'low-stock': 'bg-amber-100 text-amber-700 border-amber-200',
    'out-of-stock': 'bg-red-100 text-destructive border-red-200',
  };

  const statusLabels = {
    'in-stock': 'In Stock',
    'low-stock': 'Low Stock',
    'out-of-stock': 'Out of Stock',
  };

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-200 hover:shadow-md">
      {/* Image Area */}
      <div className="relative aspect-square overflow-hidden bg-accent">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Package className="h-16 w-16 text-muted-foreground/40" />
          </div>
        )}
        <Badge className={cn('absolute left-3 top-3 border', statusStyles[stockStatus])}>
          {statusLabels[stockStatus]}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-foreground line-clamp-1">{product.name}</h3>
            <p className="text-sm text-muted-foreground">{product.brand || 'N/A'}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-foreground">${(product.sellingPrice ?? 0).toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">Cost: ${(product.costPrice ?? 0).toFixed(2)}</p>
          </div>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          <Badge variant="outline" className="text-xs">{product.category}</Badge>
          <Badge variant="outline" className="text-xs">{product.type}</Badge>
          <Badge variant="outline" className="text-xs">{product.size}</Badge>
          <div className="flex items-center gap-1">
            <div
              className="h-3 w-3 rounded-full border border-border"
              style={{ backgroundColor: colorData?.value || '#gray' }}
            />
            <span className="text-xs text-muted-foreground">{product.color}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground">Qty:</span>
            <span className={cn(
              'text-sm font-semibold',
              stockStatus === 'out-of-stock' && 'text-destructive',
              stockStatus === 'low-stock' && 'text-amber-600'
            )}>
              {product.quantity}
            </span>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onEdit(product.id)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => onDelete(product.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
