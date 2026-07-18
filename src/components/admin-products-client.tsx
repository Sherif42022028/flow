'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Package, ShieldAlert, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { MockProduct } from '@/lib/mock-data';

interface AdminProductsClientProps {
  products: MockProduct[];
}

export function AdminProductsClient({ products }: AdminProductsClientProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingSize, setEditingSize] = useState<string>('');
  const [editingStock, setEditingStock] = useState<number>(0);
  const [saving, setSaving] = useState(false);

  const startEdit = (productId: string, sizeName: string, currentStock: number) => {
    setEditingId(productId);
    setEditingSize(sizeName);
    setEditingStock(currentStock);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingSize('');
  };

  const saveStockUpdate = async (productId: string) => {
    setSaving(true);
    try {
      const response = await fetch(`/api/admin/products/${productId}/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          size: editingSize,
          stockQuantity: editingStock,
        }),
      });

      if (response.ok) {
        setEditingId(null);
        setEditingSize('');
        router.refresh();
      } else {
        const err = await response.json();
        alert(`Failed to save stock update: ${err.error || 'Server error'}`);
      }
    } catch (error) {
      console.error(error);
      alert('Network error while saving stock update');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 w-full">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold uppercase tracking-wider text-foreground">
          Console / <span className="text-gold">Catalog Stock Manager</span>
        </h1>
        <p className="text-xs text-text-secondary">
          Track item quantities. Out-of-stock sizes are automatically crossed out on product pages.
        </p>
      </div>

      {/* Product List Grid */}
      <div className="bg-bg-secondary border border-border rounded-lg p-6 shadow-sm">
        {products.length === 0 ? (
          <p className="text-xs text-text-secondary text-center py-20">No products configured in catalog.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border font-bold uppercase text-text-secondary bg-background/30">
                  <th className="py-3 px-4">Product Details</th>
                  <th className="py-3 px-4">SKU Code</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Size & Stock Inventory</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-background/15 align-top">
                    {/* Image & Title */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded overflow-hidden border border-border/80 bg-background flex-shrink-0">
                          <Image
                            src={product.images[0]?.imageUrl || '/images/black basic1.png'}
                            alt={product.name}
                            fill
                            className="object-cover object-center"
                          />
                        </div>
                        <div>
                          <span className="font-bold uppercase text-foreground text-sm block">
                            {product.name}
                          </span>
                          <span className="text-[10px] text-text-secondary uppercase">
                            Material: {product.material.split(',')[0]}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* SKU */}
                    <td className="py-4 px-4 font-mono text-[11px] font-medium text-text-secondary pt-6">
                      {product.sku}
                    </td>

                    {/* Price */}
                    <td className="py-4 px-4 font-bold font-spaceGrotesk text-gold text-sm pt-6">
                      {product.price} EGP
                    </td>

                    {/* Size Variants & Stock */}
                    <td className="py-4 px-4 space-y-2">
                      <div className="flex flex-wrap gap-2">
                        {product.sizes.map((sz) => {
                          const isEditingThis = editingId === product.id && editingSize === sz.size;
                          const isOutOfStock = sz.stockQuantity === 0;

                          if (isEditingThis) {
                            return (
                              <div
                                key={sz.id}
                                className="flex items-center gap-1.5 p-1 bg-background border border-gold rounded text-xs animate-fadeIn"
                              >
                                <span className="font-bold text-[10px] text-gold uppercase px-1">{sz.size}:</span>
                                <input
                                  type="number"
                                  min="0"
                                  value={editingStock}
                                  onChange={(e) => setEditingStock(Math.max(0, Number(e.target.value)))}
                                  className="w-12 bg-bg-secondary text-center text-xs font-bold text-foreground focus:outline-none"
                                  autoFocus
                                />
                                <button
                                  type="button"
                                  disabled={saving}
                                  onClick={() => saveStockUpdate(product.id)}
                                  className="p-1 text-emerald-500 hover:text-emerald-400 transition-colors disabled:opacity-50"
                                >
                                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                  type="button"
                                  disabled={saving}
                                  onClick={cancelEdit}
                                  className="px-1 text-red-500 hover:text-red-400 text-[10px] uppercase font-bold transition-colors"
                                >
                                  X
                                </button>
                              </div>
                            );
                          }

                          return (
                            <button
                              key={sz.id}
                              onClick={() => startEdit(product.id, sz.size, sz.stockQuantity)}
                              className={`flex items-center gap-1.5 px-2.5 py-1.5 border rounded text-xs font-semibold hover:border-gold hover:text-gold transition-colors ${
                                isOutOfStock
                                  ? 'bg-red-500/5 border-red-500/20 text-red-500/80'
                                  : 'bg-background border-border text-foreground'
                              }`}
                            >
                              <span className="font-bold uppercase text-[10px] text-text-secondary">{sz.size}:</span>
                              <span>{sz.stockQuantity}</span>
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
