import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutGrid, List, PlusCircle } from 'lucide-react';
import { useProducts } from '@/context/ProductContext';
import { getStockStatus, Product } from '@/types/product';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProductFilters, FilterState } from '@/components/products/ProductFilters';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductTable } from '@/components/products/ProductTable';
import { EmptyState } from '@/components/products/EmptyState';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const Products: React.FC = () => {
  const navigate = useNavigate();
  const { products, deleteProduct } = useProducts();
  const { toast } = useToast();
  
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'all',
    size: 'all',
    color: 'all',
    season: 'all',
    stockStatus: 'all',
    sortBy: 'name',
  });

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.brand.toLowerCase().includes(searchLower) ||
          p.sku?.toLowerCase().includes(searchLower)
      );
    }

    // Category filter
    if (filters.category && filters.category !== 'all') {
      result = result.filter((p) => p.category === filters.category);
    }

    // Size filter
    if (filters.size && filters.size !== 'all') {
      result = result.filter((p) => p.size === filters.size);
    }

    // Color filter
    if (filters.color && filters.color !== 'all') {
      result = result.filter((p) => p.color === filters.color);
    }

    // Season filter
    if (filters.season && filters.season !== 'all') {
      result = result.filter((p) => p.season === filters.season);
    }

    // Stock status filter
    if (filters.stockStatus && filters.stockStatus !== 'all') {
      result = result.filter((p) => getStockStatus(p.quantity) === filters.stockStatus);
    }

    // Sorting
    switch (filters.sortBy) {
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'quantity-asc':
        result.sort((a, b) => a.quantity - b.quantity);
        break;
      case 'quantity-desc':
        result.sort((a, b) => b.quantity - a.quantity);
        break;
      case 'price-asc':
        result.sort((a, b) => a.sellingPrice - b.sellingPrice);
        break;
      case 'price-desc':
        result.sort((a, b) => b.sellingPrice - a.sellingPrice);
        break;
      case 'category':
        result.sort((a, b) => a.category.localeCompare(b.category));
        break;
    }

    return result;
  }, [products, filters]);

  const handleEdit = (id: string) => {
    navigate(`/edit-product/${id}`);
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      deleteProduct(deleteId);
      toast({
        title: 'Product deleted',
        description: 'The product has been removed from your inventory.',
      });
      setDeleteId(null);
    }
  };

  return (
    <AppLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Products</h1>
            <p className="text-muted-foreground">
              {filteredProducts.length} of {products.length} products
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg border border-border bg-card p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'table' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('table')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
            <Button onClick={() => navigate('/add-product')} className="gap-2">
              <PlusCircle className="h-4 w-4" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <ProductFilters
            filters={filters}
            onFilterChange={setFilters}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
          />
        </div>

        {/* Products Display */}
        {filteredProducts.length === 0 ? (
          <EmptyState />
        ) : viewMode === 'grid' ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <ProductTable
            products={filteredProducts}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Product</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this product? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppLayout>
  );
};

export default Products;
