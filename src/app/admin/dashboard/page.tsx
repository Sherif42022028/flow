import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth';
import { getOrders } from '@/lib/orders';
import { getProducts } from '@/lib/products';
import { AdminNav } from '@/components/admin-nav';
import { TrendingUp, ShoppingBag, Landmark, ShieldCheck, AlertCircle, Clock } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const isAdmin = verifyAdminSession();
  if (!isAdmin) {
    redirect('/admin/login');
  }

  // Fetch orders & products
  const orders = await getOrders();
  const products = await getProducts({});

  // Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalOrdersCount = orders.length;
  const averageValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  
  // Calculate low stock items (less than 10 quantity in sizes)
  let lowStockCount = 0;
  products.forEach(p => {
    p.sizes.forEach(sz => {
      if (sz.stockQuantity < 10) {
        lowStockCount++;
      }
    });
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow">
      <AdminNav />

      {/* Title block */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold uppercase tracking-wider text-foreground">
          Console / <span className="text-gold">Metrics Overview</span>
        </h1>
        <p className="text-xs text-text-secondary">
          Track sales performance, incoming orders and inventory status.
        </p>
      </div>

      {/* Grid of metrics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {/* Metric 1: Revenue */}
        <div className="bg-bg-secondary border border-border p-6 rounded-lg shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase text-text-secondary tracking-wider block">
              Total Sales Volume
            </span>
            <span className="text-2xl font-extrabold text-gold font-spaceGrotesk">
              {totalRevenue.toLocaleString()} EGP
            </span>
          </div>
          <div className="p-3 rounded-full bg-gold/10 text-gold border border-gold/15">
            <Landmark className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 2: Orders Count */}
        <div className="bg-bg-secondary border border-border p-6 rounded-lg shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase text-text-secondary tracking-wider block">
              Logged Orders
            </span>
            <span className="text-2xl font-extrabold text-foreground font-spaceGrotesk">{totalOrdersCount}</span>
          </div>
          <div className="p-3 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/15">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 3: AOV */}
        <div className="bg-bg-secondary border border-border p-6 rounded-lg shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase text-text-secondary tracking-wider block">
              Average Order Value
            </span>
            <span className="text-2xl font-extrabold text-foreground font-spaceGrotesk">
              {averageValue.toLocaleString()} EGP
            </span>
          </div>
          <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/15">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 4: Pending / Warning */}
        <div className="bg-bg-secondary border border-border p-6 rounded-lg shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase text-text-secondary tracking-wider block">
              Pending Validation
            </span>
            <span className="text-2xl font-extrabold text-red-500 font-spaceGrotesk">{pendingOrders}</span>
          </div>
          <div className="p-3 rounded-full bg-red-500/10 text-red-500 border border-red-500/15">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Recent Orders Table */}
        <div className="lg:col-span-2 bg-bg-secondary p-6 rounded-lg border border-border space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-border/60">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Recent Orders</h3>
            <Link
              href="/admin/orders"
              className="text-[10px] uppercase font-bold text-gold hover:underline"
            >
              Manage All Orders →
            </Link>
          </div>
          
          {orders.length === 0 ? (
            <p className="text-xs text-text-secondary py-10 text-center">No orders logged yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-border font-bold uppercase text-text-secondary bg-background/30">
                    <th className="py-2.5 px-3">Order Number</th>
                    <th className="py-2.5 px-3">Customer</th>
                    <th className="py-2.5 px-3">Phone</th>
                    <th className="py-2.5 px-3">Total</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="hover:bg-background/25">
                      <td className="py-3 px-3 font-mono font-bold text-gold">{order.orderNumber}</td>
                      <td className="py-3 px-3 font-semibold">{order.customerName}</td>
                      <td className="py-3 px-3 text-text-secondary">{order.customerPhone}</td>
                      <td className="py-3 px-3 font-semibold font-spaceGrotesk">{order.totalAmount} EGP</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-[3px] text-[9px] uppercase font-extrabold ${
                          order.status === 'pending'
                            ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                            : order.status === 'confirmed'
                            ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                            : order.status === 'shipped'
                            ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                            : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right: Stock Warning Card */}
        <div className="bg-bg-secondary p-6 rounded-lg border border-border space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground pb-2 border-b border-border/60 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-gold" />
            Inventory Stock Alerts
          </h3>
          
          {lowStockCount === 0 ? (
            <div className="text-center py-10 space-y-2">
              <ShieldCheck className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="text-xs text-text-secondary">All stock levels are fully stocked and healthy.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-[11px] text-text-secondary">
                The following size variants are running low on stock (under 10 items left). Check inventory lists:
              </p>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {products.map(p => 
                  p.sizes.filter(sz => sz.stockQuantity < 10).map(sz => (
                    <div key={`${p.id}-${sz.size}`} className="flex justify-between items-center p-2.5 rounded bg-background border border-border/60 text-xs">
                      <div>
                        <span className="font-bold block uppercase">{p.name}</span>
                        <span className="text-[10px] text-text-secondary uppercase">Size: {sz.size}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        sz.stockQuantity === 0 
                          ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
                          : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                      }`}>
                        {sz.stockQuantity} Left
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
