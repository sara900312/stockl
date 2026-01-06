import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, TrendingDown, AlertTriangle, DollarSign } from 'lucide-react';
import { useProducts } from '@/context/ProductContext';
import { analyticsAPI } from '@/services/api';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { CategoryChart } from '@/components/dashboard/CategoryChart';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { LowStockList } from '@/components/dashboard/LowStockList';

interface DashboardStats {
  totalProducts: number;
  totalStockValue: number;
  lowStockCount: number;
  outOfStockCount: number;
}

interface CategoryData {
  name: string;
  value: number;
}

const Dashboard: React.FC = () => {
  const { products, loading } = useProducts();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);
  const [statsLoading, setStatsLoading] = useState(true);

  // Fetch analytics data
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStatsLoading(true);
        const [statsData, categoriesData] = await Promise.all([
          analyticsAPI.getStats(),
          analyticsAPI.getCategories()
        ]);

        setStats(statsData);
        setCategoryData(
          categoriesData.map((cat: any) => ({
            name: cat.category,
            value: cat.count,
          }))
        );
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
        // Fall back to local calculation if API fails
        if (products.length > 0) {
          const totalProducts = products.length;
          const lowStockCount = products.filter(p => (p.quantity ?? 0) <= 5).length;
          const outOfStockCount = products.filter(p => (p.quantity ?? 0) === 0).length;
          const totalValue = products.reduce((sum, p) => sum + ((p.sellingPrice ?? 0) * (p.quantity ?? 0)), 0);

          setStats({
            totalProducts,
            totalStockValue: totalValue,
            lowStockCount,
            outOfStockCount
          });

          setCategoryData(
            ['Men', 'Women', 'Kids', 'Accessories'].map(cat => ({
              name: cat,
              value: products.filter(p => p.category === cat).length,
            })).filter(d => d.value > 0)
          );
        }
      } finally {
        setStatsLoading(false);
      }
    };

    fetchStats();
  }, [products]);

  const totalProducts = stats?.totalProducts ?? 0;
  const lowStockCount = stats?.lowStockCount ?? 0;
  const outOfStockCount = stats?.outOfStockCount ?? 0;
  const totalValue = stats?.totalStockValue ?? 0;

  return (
    <AppLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your clothing inventory</p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Products"
            value={totalProducts}
            icon={Package}
            description="Items in inventory"
          />
          <StatsCard
            title="Low Stock"
            value={lowStockCount}
            icon={TrendingDown}
            variant="warning"
            description="Need restocking"
          />
          <StatsCard
            title="Out of Stock"
            value={outOfStockCount}
            icon={AlertTriangle}
            variant="danger"
            description="Requires attention"
          />
          <StatsCard
            title="Total Value"
            value={`$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
            icon={DollarSign}
            variant="success"
            description="Retail value"
          />
        </div>

        {/* Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <QuickActions />
            <CategoryChart data={categoryData} />
          </div>
          <div>
            <LowStockList products={products} />
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
