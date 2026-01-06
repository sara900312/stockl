import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useProducts } from '@/context/ProductContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProductForm } from '@/components/products/ProductForm';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const AddProduct: React.FC = () => {
  const navigate = useNavigate();
  const { addProduct } = useProducts();
  const { toast } = useToast();

  const handleSubmit = (data: Parameters<typeof addProduct>[0]) => {
    addProduct(data);
    toast({
      title: 'Product added',
      description: 'The product has been added to your inventory.',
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
          <h1 className="text-3xl font-bold text-foreground">Add New Product</h1>
          <p className="text-muted-foreground">Fill in the details to add a new product to your inventory</p>
        </div>

        {/* Form */}
        <div className="max-w-4xl">
          <ProductForm
            onSubmit={handleSubmit}
            onCancel={() => navigate(-1)}
          />
        </div>
      </div>
    </AppLayout>
  );
};

export default AddProduct;
