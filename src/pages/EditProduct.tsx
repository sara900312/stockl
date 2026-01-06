import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useProducts } from '@/context/ProductContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProductForm } from '@/components/products/ProductForm';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const EditProduct: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getProductById, updateProduct } = useProducts();
  const { toast } = useToast();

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

  const handleSubmit = (data: Parameters<typeof updateProduct>[1]) => {
    updateProduct(product.id, data);
    toast({
      title: 'Product updated',
      description: 'The product has been updated successfully.',
    });
    navigate('/products');
  };

  return (
    <AppLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Edit Product</h1>
          <p className="text-muted-foreground">Update the product information</p>
        </div>

        {/* Form */}
        <div className="max-w-4xl">
          <ProductForm
            product={product}
            onSubmit={handleSubmit}
            onCancel={() => navigate(-1)}
            isEditing
          />
        </div>
      </div>
    </AppLayout>
  );
};

export default EditProduct;
