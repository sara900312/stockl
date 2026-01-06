import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Edit, Package, Calendar, Tag } from 'lucide-react';
import { useProducts } from '@/context/ProductContext';
import { getStockStatus, COLORS } from '@/types/product';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const ProductDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getProductById } = useProducts();

  const product = id ? getProductById(id) : undefined;

  if (!product) {
    return (
      <AppLayout>
        <div className="flex min-h-[400px] items-center justify-center p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground">Product not found</h2>
            <p className="mt-2 text-muted-foreground">The product you're looking for doesn't exist.</p>
            <Button onClick={() => navigate('/products')} className="mt-4">
              Back to Products
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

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
    <AppLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="mb-4 gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
            <p className="text-muted-foreground">{product.brand}</p>
          </div>
          <Button onClick={() => navigate(`/edit-product/${product.id}`)} className="gap-2">
            <Edit className="h-4 w-4" />
            Edit Product
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="aspect-square overflow-hidden rounded-lg bg-accent">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Package className="h-24 w-24 text-muted-foreground/40" />
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Stock Status */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Stock Status</p>
                  <p className={cn(
                    'text-3xl font-bold',
                    stockStatus === 'out-of-stock' && 'text-destructive',
                    stockStatus === 'low-stock' && 'text-amber-600',
                    stockStatus === 'in-stock' && 'text-emerald-600'
                  )}>
                    {product.quantity} units
                  </p>
                </div>
                <Badge className={cn('text-sm', statusStyles[stockStatus])}>
                  {statusLabels[stockStatus]}
                </Badge>
              </div>
            </div>

            {/* Pricing */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="mb-4 font-semibold text-foreground">Pricing</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Cost Price</p>
                  <p className="text-xl font-bold text-foreground">${(product.costPrice ?? 0).toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Selling Price</p>
                  <p className="text-xl font-bold text-foreground">${(product.sellingPrice ?? 0).toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Profit Margin</p>
                  <p className="text-xl font-bold text-emerald-600">
                    ${((product.sellingPrice ?? 0) - (product.costPrice ?? 0)).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="mb-4 font-semibold text-foreground">Product Information</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Category</p>
                    <Badge variant="outline" className="mt-1">{product.category}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <Badge variant="outline" className="mt-1">{product.type}</Badge>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Size</p>
                    <p className="mt-1 font-medium text-foreground">{product.size}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Color</p>
                    <div className="mt-1 flex items-center gap-2">
                      <div
                        className="h-4 w-4 rounded-full border border-border"
                        style={{ backgroundColor: colorData?.value || '#gray' }}
                      />
                      <span className="font-medium text-foreground">{product.color}</span>
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Season</p>
                    <div className="mt-1 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">{product.season}</span>
                    </div>
                  </div>
                  {product.sku && (
                    <div>
                      <p className="text-sm text-muted-foreground">SKU / Barcode</p>
                      <div className="mt-1 flex items-center gap-2">
                        <Tag className="h-4 w-4 text-muted-foreground" />
                        <span className="font-mono text-sm text-foreground">{product.sku}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Notes */}
            {product.notes && (
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <h3 className="mb-2 font-semibold text-foreground">Notes</h3>
                <p className="text-muted-foreground">{product.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default ProductDetails;
