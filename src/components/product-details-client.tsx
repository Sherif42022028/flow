'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { MessageSquare, AlertTriangle, ArrowLeft, Ruler, Shield, Sparkles, X, Check, Camera, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';
import { MockProduct } from '@/lib/mock-data';

interface ProductDetailsClientProps {
  product: MockProduct;
}

export function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.colorName || '');
  const [showSizeError, setShowSizeError] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');

  // Order Steps: 'none' | 'form' | 'receipt'
  const [orderStep, setOrderStep] = useState<'none' | 'form' | 'receipt'>('none');
  const [orderId, setOrderId] = useState('');
  
  // Checkout Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [governorate, setGovernorate] = useState('cairo_giza'); // cairo_giza | alexandria | other
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, []);

  const whatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '201035269808';

  const handleOrderClick = () => {
    if (!selectedSize) {
      setShowSizeError(true);
      // Scroll to size selector
      const sizeSelectorEl = document.getElementById('size-selector-section');
      if (sizeSelectorEl) {
        sizeSelectorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      setShowSizeError(false);
      setOrderStep('form');
    }
  };

  const getShippingCost = () => {
    if (governorate === 'cairo_giza') return 60;
    if (governorate === 'alexandria') return 75;
    return 90;
  };

  const getGovernorateLabel = () => {
    if (governorate === 'cairo_giza') return 'القاهرة والجيزة (Cairo & Giza)';
    if (governorate === 'alexandria') return 'الإسكندرية (Alexandria)';
    return 'باقي المحافظات (Other Governorates)';
  };

  const getWhatsAppLink = (generatedOrderId: string) => {
    const shippingCost = getShippingCost();
    const totalCost = product.price + shippingCost;
    
    const message = `طلب جديد من موقع FLOW! 🛍️
━━━━━━━━━━━━━━━━━━
• كود الطلب: #${generatedOrderId}
• المنتج: ${product.name}
• المقاس: ${selectedSize}
• اللون: ${selectedColor || 'N/A'}
• السعر: ${product.price} EGP
━━━━━━━━━━━━━━━━━━
📝 بيانات الشحن:
• الاسم: ${fullName}
• الهاتف: ${phone}
• العنوان: ${address}
• المحافظة: ${getGovernorateLabel()}
━━━━━━━━━━━━━━━━━━
• مصاريف الشحن: ${shippingCost} EGP
• الإجمالي النهائي: ${totalCost} EGP
━━━━━━━━━━━━━━━━━━
رابط المنتج: ${currentUrl || `${process.env.NEXT_PUBLIC_APP_URL}/product/${product.slug}`}

*يرجى تأكيد إرسال هذه الرسالة لإكمال طلبك وتأكيده!*`;

    return `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setFormError('يرجى ملء جميع الحقول المطلوبة لتأكيد الشحن.');
      return;
    }

    if (phone.trim().length < 10) {
      setFormError('رقم الهاتف غير صالح. يرجى إدخال رقم صحيح.');
      return;
    }

    const generatedId = `FL-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderId(generatedId);
    
    // Redirect to WhatsApp with order details in new tab
    const waLink = getWhatsAppLink(generatedId);
    window.open(waLink, '_blank');

    // Move to receipt screen
    setOrderStep('receipt');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
      {/* Product Image Section */}
      <div className="space-y-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase font-extrabold tracking-widest text-text-secondary hover:text-gold transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>
        
        {/* Main image preview */}
        <div className="relative aspect-square w-full rounded-lg overflow-hidden border border-border bg-bg-secondary">
          <Image
            src={product.images[activeImgIdx]?.imageUrl || '/images/black basic1.png'}
            alt={product.images[activeImgIdx]?.altText || product.name}
            fill
            priority
            className="object-cover object-center transition-all duration-300"
          />
        </div>

        {/* Thumbnails list */}
        {product.images.length > 1 && (
          <div className="grid grid-cols-3 gap-3 pt-2">
            {product.images.map((img, index) => (
              <button
                key={img.id}
                onClick={() => setActiveImgIdx(index)}
                className={`relative aspect-square rounded-md overflow-hidden border transition-all duration-300 ${
                  activeImgIdx === index ? 'border-gold ring-1 ring-gold/50' : 'border-border hover:border-gold/50'
                }`}
              >
                <Image
                  src={img.imageUrl}
                  alt={img.altText || product.name}
                  fill
                  className="object-cover object-center"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info Section */}
      <div className="space-y-6 flex flex-col justify-start">
        <div>
          <span className="text-xs uppercase font-extrabold text-gold tracking-[0.2em] inline-block mb-2">
            FLOW Signature
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide text-foreground">
            {product.name}
          </h1>
          <p className="text-xs text-text-secondary mt-1 font-mono uppercase tracking-wider">SKU: {product.sku}</p>
        </div>

        {/* Pricing */}
        <div className="flex items-baseline gap-4 py-2 border-y border-border/60">
          <span className="text-3xl font-extrabold text-gold font-spaceGrotesk">
            {product.price} EGP
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-text-secondary line-through font-spaceGrotesk">
              {product.compareAtPrice} EGP
            </span>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2 text-sm text-text-secondary leading-relaxed">
          <p>{product.description}</p>
        </div>

        {/* Product Details Specs */}
        <div className="bg-bg-secondary p-4 rounded-lg border border-border/80 text-xs space-y-2">
          <div className="flex justify-between border-b border-border/50 pb-2">
            <span className="font-bold text-text-secondary uppercase">Material</span>
            <span className="text-foreground font-semibold">{product.material}</span>
          </div>
          <div className="flex justify-between border-b border-border/50 pb-2">
            <span className="font-bold text-text-secondary uppercase">Care</span>
            <span className="text-foreground font-semibold">{product.careInstructions}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-text-secondary uppercase">Availability</span>
            <span className="text-emerald-500 font-extrabold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Handcrafted Drop
            </span>
          </div>
        </div>

        {/* Size selector */}
        <div id="size-selector-section" className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">
              Select Size <span className="text-red-500 font-extrabold">*</span>
            </span>
            <Link
              href="/size-guide"
              target="_blank"
              className="text-[10px] uppercase font-bold text-gold hover:underline flex items-center gap-1"
            >
              <Ruler className="w-3.5 h-3.5" />
              Size Guide
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {product.sizes.map((sz) => {
              const isSelected = selectedSize === sz.size;
              const isOutOfStock = sz.stockQuantity <= 0 || !sz.isAvailable;

              return (
                <button
                  key={sz.id}
                  disabled={isOutOfStock}
                  onClick={() => {
                    setSelectedSize(sz.size);
                    setShowSizeError(false);
                  }}
                  className={`px-4 py-2 text-xs font-semibold rounded border transition-all duration-300 ${
                    isOutOfStock
                      ? 'bg-bg-secondary border-border/40 text-text-secondary/40 cursor-not-allowed line-through'
                      : isSelected
                      ? 'bg-gold border-gold text-black shadow-md'
                      : 'bg-background border-border text-foreground hover:border-gold hover:text-gold'
                  }`}
                >
                  {sz.size} {isOutOfStock && '(Out)'}
                </button>
              );
            })}
          </div>

          {showSizeError && (
            <div className="flex items-center gap-1.5 text-xs text-red-500 font-semibold bg-red-500/10 border border-red-500/20 p-2.5 rounded">
              <AlertTriangle className="w-4 h-4" />
              Please select a size before completing your order.
            </div>
          )}
        </div>

        {/* WhatsApp CTA Action Button */}
        <div className="pt-4">
          <button
            onClick={handleOrderClick}
            className="w-full flex items-center justify-center gap-3 py-4 text-sm font-bold uppercase tracking-widest rounded-full transition-all duration-300 shadow-xl bg-gold text-black hover:bg-gold-hover hover:scale-[1.02] shadow-gold/25"
          >
            <MessageSquare className="w-5 h-5" />
            Order on WhatsApp
          </button>
          <span className="text-[10px] text-text-secondary text-center block mt-3 font-semibold">
            🛡️ Cash on Delivery | 14-Day Returns | Verified Business
          </span>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────── */}
      {/* STEP 1: CHECKOUT SHIPPING FORM MODAL */}
      {/* ──────────────────────────────────────────────────────── */}
      {orderStep === 'form' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-bg-secondary border border-border/80 rounded-lg shadow-2xl max-w-md w-full relative overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-5 border-b border-border/60 flex items-center justify-between bg-background/50">
              <h3 className="text-base font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold" />
                بيانات الشحن (Shipping Details)
              </h3>
              <button
                onClick={() => setOrderStep('none')}
                className="p-1 text-text-secondary hover:text-gold transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form */}
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4 overflow-y-auto flex-grow text-right" dir="rtl">
              {/* Product preview */}
              <div className="flex items-center gap-3 p-3 bg-background rounded-md border border-border mb-2 text-left" dir="ltr">
                <div className="relative w-12 h-12 rounded overflow-hidden bg-bg-secondary border border-border flex-shrink-0">
                  <Image
                    src={product.images[0]?.imageUrl || '/images/black basic1.png'}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-foreground">{product.name}</h4>
                  <span className="text-[10px] text-gold uppercase font-bold tracking-wider">
                    Size: {selectedSize} | Color: {selectedColor} | {product.price} EGP
                  </span>
                </div>
              </div>

              {formError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-xs text-red-500 font-semibold rounded flex items-center gap-2 text-right justify-start" dir="rtl">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Name */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
                  الاسم بالكامل (Full Name) <span className="text-red-500 font-extrabold">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="محمد أحمد علي"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-background border border-border focus:border-gold rounded-md py-2 px-3 text-xs focus:outline-none text-foreground transition-colors duration-300 text-right"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
                  رقم الهاتف (Phone Number) <span className="text-red-500 font-extrabold">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="010XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-background border border-border focus:border-gold rounded-md py-2 px-3 text-xs focus:outline-none text-foreground transition-colors duration-300 text-left font-mono"
                  dir="ltr"
                />
              </div>

              {/* Governorate Dropdown */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
                  المحافظة (Governorate) <span className="text-red-500 font-extrabold">*</span>
                </label>
                <select
                  value={governorate}
                  onChange={(e) => setGovernorate(e.target.value)}
                  className="w-full bg-background border border-border focus:border-gold rounded-md py-2 px-3 text-xs focus:outline-none text-foreground transition-colors duration-300 text-right cursor-pointer"
                >
                  <option value="cairo_giza">القاهرة والجيزة (شحن 60 EGP)</option>
                  <option value="alexandria">الإسكندرية (شحن 75 EGP)</option>
                  <option value="other">باقي المحافظات (شحن 90 EGP)</option>
                </select>
              </div>

              {/* Detail Address */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
                  العنوان بالتفصيل (Detailed Address) <span className="text-red-500 font-extrabold">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="اسم الشارع، رقم العمارة، الدور، الشقة، بجوار علامة مميزة"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-background border border-border focus:border-gold rounded-md py-2 px-3 text-xs focus:outline-none text-foreground transition-colors duration-300 text-right resize-none"
                />
              </div>

              {/* Order Submission Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-gold text-black font-bold uppercase tracking-wider text-xs rounded-md hover:bg-gold-hover transition-colors shadow-lg hover:shadow-gold/15 mt-4"
              >
                <MessageSquare className="w-4 h-4" />
                تأكيد الطلب والذهاب للواتساب
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────── */}
      {/* STEP 2: SCREENSHOT-READY RECEIPT MODAL */}
      {/* ──────────────────────────────────────────────────────── */}
      {orderStep === 'receipt' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
          <div className="max-w-md w-full my-auto space-y-4">
            
            {/* Screenshot Alert Banner */}
            <div className="bg-amber-500/10 border border-amber-500/35 p-4 rounded-lg flex items-start gap-3 text-right" dir="rtl">
              <Camera className="w-8 h-8 text-amber-500 flex-shrink-0 animate-pulse mt-0.5" />
              <div>
                <h4 className="text-sm font-extrabold text-amber-500 uppercase tracking-wide">
                  ⚠️ خطوة هامة جداً (Action Required)
                </h4>
                <p className="text-xs text-text-secondary leading-relaxed mt-1">
                  يرجى **أخذ لقطة شاشة (Screenshot)** لهذا الإيصال فوراً وإرسالها في شات الواتساب لتأكيد وحجز طلبك!
                </p>
              </div>
            </div>

            {/* The actual receipt container */}
            <div id="receipt-card" className="bg-black border border-gold/45 rounded-lg p-6 shadow-2xl space-y-6 relative overflow-hidden bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(197,160,89,0.08),rgba(0,0,0,0))]">
              {/* Gold border decorations */}
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent"></div>

              {/* Logo / Brand Header */}
              <div className="text-center space-y-1">
                <span className="text-[24px] font-black uppercase tracking-widest text-foreground block">
                  FLOW<span className="text-gold">.</span>
                </span>
                <span className="text-[9px] uppercase font-bold text-text-secondary tracking-[0.3em] block">
                  ORDER CONFIRMATION RECEIPT
                </span>
              </div>

              {/* Receipt metadata block */}
              <div className="flex justify-between items-center bg-bg-secondary p-3 rounded border border-border/40 text-xs">
                <div>
                  <span className="text-text-secondary block text-[10px]">DATE</span>
                  <span className="font-bold text-foreground font-mono">
                    {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-text-secondary block text-[10px]">ORDER ID</span>
                  <span className="font-extrabold text-gold font-mono text-sm">
                    #{orderId}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-text-secondary border-b border-border/50 pb-1">
                  Product Details / تفاصيل المنتج
                </h4>
                <div className="flex justify-between text-xs">
                  <div>
                    <span className="font-bold text-foreground block">{product.name}</span>
                    <span className="text-[10px] text-text-secondary uppercase">
                      Size: {selectedSize} | Color: {selectedColor}
                    </span>
                  </div>
                  <span className="font-bold font-spaceGrotesk text-foreground">{product.price} EGP</span>
                </div>
              </div>

              {/* Customer Info */}
              <div className="space-y-2.5" dir="rtl">
                <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-text-secondary border-b border-border/50 pb-1 text-right" dir="rtl">
                  Shipping Info / بيانات الشحن
                </h4>
                <div className="space-y-1.5 text-xs text-right">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">الاسم:</span>
                    <span className="font-bold text-foreground">{fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">الهاتف:</span>
                    <span className="font-mono font-bold text-foreground" dir="ltr">{phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">المحافظة:</span>
                    <span className="font-bold text-foreground">{getGovernorateLabel().split('(')[0].trim()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">العنوان:</span>
                    <span className="font-bold text-foreground text-left max-w-[200px]" dir="ltr">{address}</span>
                  </div>
                </div>
              </div>

              {/* Total calculations */}
              <div className="pt-4 border-t border-dashed border-border/80 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">Subtotal (المنتج)</span>
                  <span className="font-medium text-foreground">{product.price} EGP</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">Shipping (الشحن)</span>
                  <span className="font-medium text-foreground">{getShippingCost()} EGP</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold pt-2 border-t border-border/50">
                  <span className="text-gold uppercase tracking-wider">Total / الإجمالي</span>
                  <span className="text-gold font-spaceGrotesk text-base">{product.price + getShippingCost()} EGP</span>
                </div>
              </div>

              {/* Footer Note */}
              <div className="text-center p-3.5 bg-bg-secondary rounded border border-border/50 text-[10px] text-text-secondary leading-relaxed">
                💳 الدفع عند الاستلام (Cash on Delivery)
                <br />
                📦 يرجى مراجعة المقاس مع المندوب عند الاستلام
              </div>
            </div>

            {/* Actions Panel below card */}
            <div className="flex flex-col gap-2.5">
              <a
                href={getWhatsAppLink(orderId)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold uppercase tracking-wider text-xs rounded-md shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                أعد فتح الواتساب (Reopen WhatsApp)
              </a>
              <button
                onClick={() => setOrderStep('none')}
                className="w-full py-3 bg-bg-secondary hover:bg-background border border-border text-foreground text-xs uppercase font-bold tracking-wider rounded-md transition-colors"
              >
                إغلاق (Close Receipt)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
