import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash2, Eye } from 'lucide-react';
import { Product, getStockStatus, COLORS } from '@/types/product';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface ProductTableProps {
  products: Product[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({ products, onEdit, onDelete }) => {
  const navigate = useNavigate();

  const statusStyles = {
    'in-stock': 'bg-emerald-100 text-emerald-700',
    'low-stock': 'bg-amber-100 text-amber-700',
    'out-of-stock': 'bg-red-100 text-destructive',
  };

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-accent/50">
            <TableHead className="w-[250px]">Product</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Color</TableHead>
            <TableHead className="text-right">Quantity</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[120px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => {
            const stockStatus = getStockStatus(product.quantity);
            const colorData = COLORS.find(c => c.name === product.color);
            
            return (
              <TableRow key={product.id} className="hover:bg-accent/30">
                <TableCell>
                  <div>
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.brand} • {product.sku}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{product.category}</Badge>
                </TableCell>
                <TableCell className="font-medium">{product.size}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-4 w-4 rounded-full border border-border"
                      style={{ backgroundColor: colorData?.value || '#gray' }}
                    />
                    <span className="text-sm">{product.color}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <span className={cn(
                    'font-semibold',
                    stockStatus === 'out-of-stock' && 'text-destructive',
                    stockStatus === 'low-stock' && 'text-amber-600'
                  )}>
                    {product.quantity}
                  </span>
                </TableCell>
                <TableCell className="text-right font-semibold">
                  ${(product.sellingPrice ?? 0).toFixed(2)}
                </TableCell>
                <TableCell>
                  <Badge className={statusStyles[stockStatus]}>
                    {stockStatus === 'in-stock' && 'In Stock'}
                    {stockStatus === 'low-stock' && 'Low Stock'}
                    {stockStatus === 'out-of-stock' && 'Out of Stock'}
                  </Badge>
                </TableCell>
                <TableCell>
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
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
