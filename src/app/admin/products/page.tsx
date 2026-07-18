import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth';
import { getProducts } from '@/lib/products';
import { AdminNav } from '@/components/admin-nav';
import { AdminProductsClient } from '@/components/admin-products-client';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  const isAdmin = verifyAdminSession();
  if (!isAdmin) {
    redirect('/admin/login');
  }

  // Fetch product list for inventory editor
  const products = await getProducts({});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow">
      <AdminNav />
      <AdminProductsClient products={products} />
    </div>
  );
}
