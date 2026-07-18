import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth';
import { getOrders } from '@/lib/orders';
import { getProducts } from '@/lib/products';
import { AdminNav } from '@/components/admin-nav';
import { AdminOrdersClient } from '@/components/admin-orders-client';

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
  const isAdmin = verifyAdminSession();
  if (!isAdmin) {
    redirect('/admin/login');
  }

  // Fetch orders and products for selection
  const orders = await getOrders();
  const products = await getProducts({});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow">
      <AdminNav />
      <AdminOrdersClient orders={orders} products={products} />
    </div>
  );
}
