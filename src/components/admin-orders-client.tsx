'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Check, MessageSquare, Trash2, Calendar, FileText, ChevronDown, User, Phone, MapPin, Loader2 } from 'lucide-react';
import { MockOrder, MockOrderItem } from '@/lib/orders';
import { MockProduct } from '@/lib/mock-data';

interface AdminOrdersClientProps {
  orders: MockOrder[];
  products: MockProduct[];
}

export function AdminOrdersClient({ orders, products }: AdminOrdersClientProps) {
  const router = useRouter();
  const [formOpen, setFormOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Customer info state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  // Draft items in this new order
  const [draftItems, setDraftItems] = useState<Omit<MockOrderItem, 'id'>[]>([]);

  // Current item selection state
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [selectedSize, setSelectedSize] = useState(products[0]?.sizes[0]?.size || 'One Size');
  const [selectedColor, setSelectedColor] = useState(products[0]?.colors[0]?.colorName || '');
  const [quantity, setQuantity] = useState(1);

  const selectedProduct = products.find(p => p.id === selectedProductId);

  // When selected product changes, auto-update size and color defaults
  const handleProductChange = (prodId: string) => {
    setSelectedProductId(prodId);
    const prod = products.find(p => p.id === prodId);
    if (prod) {
      setSelectedSize(prod.sizes[0]?.size || 'One Size');
      setSelectedColor(prod.colors[0]?.colorName || '');
    }
  };

  const addDraftItem = () => {
    if (!selectedProduct) return;
    
    // Check duplicate in draft
    const duplicateIdx = draftItems.findIndex(
      item => item.productName === selectedProduct.name && item.size === selectedSize && item.color === selectedColor
    );

    if (duplicateIdx > -1) {
      const updated = [...draftItems];
      updated[duplicateIdx].quantity += quantity;
      setDraftItems(updated);
    } else {
      setDraftItems([
        ...draftItems,
        {
          productName: selectedProduct.name,
          size: selectedSize,
          color: selectedColor,
          quantity,
          unitPrice: selectedProduct.price,
        },
      ]);
    }
    setQuantity(1);
  };

  const removeDraftItem = (idx: number) => {
    setDraftItems(draftItems.filter((_, i) => i !== idx));
  };

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (draftItems.length === 0) {
      alert('Please add at least one item to the order');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerAddress,
          notes: orderNotes,
          items: draftItems,
        }),
      });

      if (response.ok) {
        // Reset form
        setCustomerName('');
        setCustomerPhone('');
        setCustomerAddress('');
        setOrderNotes('');
        setDraftItems([]);
        setFormOpen(false);
        router.refresh();
      } else {
        const err = await response.json();
        alert(`Failed to log order: ${err.error || 'Server error'}`);
      }
    } catch (error) {
      console.error(error);
      alert('Network error while logging order');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        router.refresh();
      } else {
        alert('Failed to update status');
      }
    } catch (error) {
      console.error(error);
      alert('Network error updating status');
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-red-500/10 text-red-500 border border-red-500/20';
      case 'confirmed': return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      case 'shipped': return 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20';
      case 'delivered': return 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border border-gray-500/20';
    }
  };

  return (
    <div className="space-y-8 w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold uppercase tracking-wider text-foreground">
            Console / <span className="text-gold">Order Logger</span>
          </h1>
          <p className="text-xs text-text-secondary">
            Log orders received via WhatsApp chat and update delivery tracking status.
          </p>
        </div>
        <button
          onClick={() => setFormOpen(!formOpen)}
          className="flex items-center gap-2 px-5 py-2.5 bg-gold text-black font-bold uppercase tracking-wider text-xs rounded-full hover:bg-gold-hover shadow-lg hover:shadow-gold/15 transition-all duration-300"
        >
          <Plus className="w-4 h-4" />
          {formOpen ? 'Close Logger Form' : 'Log New Order'}
        </button>
      </div>

      {/* Manual order logging form */}
      {formOpen && (
        <form onSubmit={handleCreateOrder} className="bg-bg-secondary border border-gold/30 p-6 rounded-lg shadow-xl space-y-6 animate-fadeIn">
          <div className="pb-3 border-b border-border/80">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gold">Order Entry Details</h3>
            <p className="text-[10px] text-text-secondary">Fill this out based on what the client requested in the WhatsApp chat.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Customer Name */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary block">Customer Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ashraf Mohamed"
                  className="w-full bg-background border border-border focus:border-gold rounded-md py-2.5 pl-10 pr-4 text-xs focus:outline-none text-foreground"
                />
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              </div>
            </div>

            {/* Customer Phone */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary block">WhatsApp Phone</label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="01035269808"
                  className="w-full bg-background border border-border focus:border-gold rounded-md py-2.5 pl-10 pr-4 text-xs focus:outline-none text-foreground"
                />
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary block">Delivery Address</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Street, Governorate, Egypt"
                  className="w-full bg-background border border-border focus:border-gold rounded-md py-2.5 pl-10 pr-4 text-xs focus:outline-none text-foreground"
                />
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Notes */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-text-secondary block">Special Notes</label>
              <textarea
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="E.g. Wants size check on delivery, delivery after 5 PM, etc."
                className="w-full bg-background border border-border focus:border-gold rounded-md py-2.5 px-4 text-xs focus:outline-none text-foreground h-24 resize-none"
              />
            </div>

            {/* Item builder */}
            <div className="bg-background border border-border p-4 rounded-lg space-y-4">
              <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">Add Items to Cart</span>
              
              <div className="grid grid-cols-2 gap-3">
                {/* Product */}
                <div className="col-span-2">
                  <select
                    value={selectedProductId}
                    onChange={(e) => handleProductChange(e.target.value)}
                    className="w-full bg-bg-secondary border border-border focus:border-gold rounded-md p-2 text-xs text-foreground focus:outline-none"
                  >
                    {products.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.price} EGP)</option>
                    ))}
                  </select>
                </div>

                {/* Size picker */}
                {selectedProduct && (
                  <div>
                    <select
                      value={selectedSize}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      className="w-full bg-bg-secondary border border-border focus:border-gold rounded-md p-2 text-xs text-foreground focus:outline-none"
                    >
                      {selectedProduct.sizes.map(sz => (
                        <option key={sz.id} value={sz.size}>{sz.size}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Color picker */}
                {selectedProduct && selectedProduct.colors.length > 0 ? (
                  <div>
                    <select
                      value={selectedColor}
                      onChange={(e) => setSelectedColor(e.target.value)}
                      className="w-full bg-bg-secondary border border-border focus:border-gold rounded-md p-2 text-xs text-foreground focus:outline-none"
                    >
                      {selectedProduct.colors.map(col => (
                        <option key={col.id} value={col.colorName}>{col.colorName}</option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <input disabled value="N/A" className="w-full bg-bg-secondary/40 border border-border rounded-md p-2 text-xs text-text-secondary/40" />
                  </div>
                )}

                {/* Quantity */}
                <div>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full bg-bg-secondary border border-border focus:border-gold rounded-md p-2 text-xs text-foreground focus:outline-none"
                  />
                </div>

                {/* Add button */}
                <button
                  type="button"
                  onClick={addDraftItem}
                  className="px-4 bg-gold hover:bg-gold-hover text-black font-bold uppercase tracking-wider text-[10px] rounded-md transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Item
                </button>
              </div>
            </div>
          </div>

          {/* Draft Item Checklist */}
          {draftItems.length > 0 && (
            <div className="space-y-2 bg-background border border-border p-4 rounded-lg">
              <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">Draft Items List</span>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {draftItems.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-bg-secondary p-2.5 rounded border border-border text-xs">
                    <div>
                      <span className="font-bold block uppercase">{item.productName}</span>
                      <span className="text-[10px] text-text-secondary uppercase">
                        Size: {item.size} {item.color ? `| Color: ${item.color}` : ''} | Qty: {item.quantity}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold font-spaceGrotesk">{item.unitPrice * item.quantity} EGP</span>
                      <button
                        type="button"
                        onClick={() => removeDraftItem(idx)}
                        className="text-red-500 hover:text-red-700 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-right font-bold text-sm text-gold pt-2 border-t border-border/40 font-spaceGrotesk">
                Total Amount: {draftItems.reduce((s,i) => s + (i.unitPrice * i.quantity), 0)} EGP
              </div>
            </div>
          )}

          {/* Submit */}
          <div className="text-right">
            <button
              type="submit"
              disabled={loading || draftItems.length === 0}
              className="px-6 py-3 bg-gold hover:bg-gold-hover text-black font-bold uppercase tracking-widest text-xs rounded-md shadow-lg transition-all duration-300 disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Logging Order...
                </span>
              ) : (
                'Confirm & Log Order'
              )}
            </button>
          </div>
        </form>
      )}

      {/* Orders log table */}
      <div className="bg-bg-secondary border border-border rounded-lg p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Logged Orders History</h3>
        
        {orders.length === 0 ? (
          <p className="text-xs text-text-secondary text-center py-20">No orders logged in the database yet.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="p-5 border border-border bg-background rounded-lg flex flex-col md:flex-row gap-6 md:items-center justify-between"
              >
                {/* Order header & items */}
                <div className="space-y-3 flex-grow">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono font-bold text-gold">{order.orderNumber}</span>
                    <span className="text-[10px] text-text-secondary flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <a
                      href={`https://wa.me/${order.customerPhone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] uppercase font-extrabold text-green-500 hover:underline flex items-center gap-1 ml-2"
                    >
                      <MessageSquare className="w-3 h-3" /> Chat Customer
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="font-bold text-text-secondary uppercase text-[10px] block">Customer</span>
                      <span className="font-semibold text-foreground">{order.customerName}</span>
                    </div>
                    <div>
                      <span className="font-bold text-text-secondary uppercase text-[10px] block">Phone</span>
                      <span className="text-foreground">{order.customerPhone}</span>
                    </div>
                    <div>
                      <span className="font-bold text-text-secondary uppercase text-[10px] block">Address</span>
                      <span className="text-foreground line-clamp-1">{order.customerAddress || 'N/A'}</span>
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="pl-4 border-l-2 border-gold/40 text-xs space-y-1">
                    <span className="font-bold text-text-secondary uppercase text-[9px] block mb-1">Ordered Items</span>
                    {order.items.map((item) => (
                      <div key={item.id} className="text-foreground/90 font-medium">
                        {item.productName} ({item.size} {item.color ? `| ${item.color}` : ''}) x{item.quantity} - <span className="font-spaceGrotesk font-semibold text-gold">{item.unitPrice * item.quantity} EGP</span>
                      </div>
                    ))}
                  </div>

                  {order.notes && (
                    <div className="text-[11px] text-text-secondary italic flex items-start gap-1 bg-bg-secondary p-2 rounded">
                      <FileText className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                      <span>{order.notes}</span>
                    </div>
                  )}
                </div>

                {/* Order price & status switcher */}
                <div className="flex flex-row md:flex-col justify-between md:items-end gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-border/40">
                  <div className="text-left md:text-right space-y-0.5">
                    <span className="text-[10px] font-bold uppercase text-text-secondary block">Total Payment</span>
                    <span className="text-xl font-bold text-gold font-spaceGrotesk">{order.totalAmount} EGP</span>
                  </div>

                  <div className="relative">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`text-xs font-bold uppercase tracking-wider py-1.5 pl-3.5 pr-8 rounded-[4px] border appearance-none focus:outline-none font-mono cursor-pointer ${getStatusStyle(
                        order.status
                      )}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/75 pointer-events-none" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
