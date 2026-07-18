'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { MockProduct } from '@/lib/mock-data';

interface ProductCardProps {
  product: MockProduct;
  categoryName?: string;
}

export function ProductCard({ product, categoryName = 'Clothing' }: ProductCardProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const imagesCount = product.images.length;

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === 0 ? imagesCount - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === imagesCount - 1 ? 0 : prev + 1));
  };

  return (
    <div className="group flex flex-col bg-bg-secondary border border-border/60 rounded-lg overflow-hidden hover:shadow-xl hover:border-gold/50 transition-all duration-300 relative">
      
      {/* Product Image Slider Slot */}
      <div className="relative aspect-square overflow-hidden bg-background">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.images[currentIdx]?.imageUrl || '/images/black basic1.png'}
            alt={product.images[currentIdx]?.altText || product.name}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-102"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
          {product.isNewArrival && (
            <span className="px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-widest bg-gold text-black rounded">
              New
            </span>
          )}
          {product.compareAtPrice && (
            <span className="px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-widest bg-red-600 text-white rounded">
              Sale
            </span>
          )}
        </div>

        {/* Slider Controls (Left / Right Arrow) - Visible on hover */}
        {imagesCount > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-gold hover:text-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 focus:outline-none"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-gold hover:text-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 focus:outline-none"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Dot Indicators */}
        {imagesCount > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20 bg-black/35 px-2.5 py-1 rounded-full backdrop-blur-sm pointer-events-none">
            {product.images.map((_, index) => (
              <span
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  currentIdx === index ? 'bg-gold w-3' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Hover Quick actions overlay */}
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span
            className="flex items-center gap-2 px-5 py-3 bg-white text-black font-bold uppercase tracking-wider text-xs rounded-full shadow-lg hover:bg-gold hover:text-black transition-colors pointer-events-auto"
          >
            <Eye className="w-4 h-4" />
            <Link href={`/product/${product.slug}`}>View Details</Link>
          </span>
        </div>
      </div>

      {/* Info Wrap */}
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest mb-1.5">
          {categoryName}
        </span>
        <Link href={`/product/${product.slug}`} className="hover:text-gold transition-colors">
          <h3 className="text-base font-bold uppercase tracking-wide mb-2 line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-text-secondary line-clamp-2 mb-4 flex-grow">
          {product.shortDescription}
        </p>

        <div className="flex justify-between items-center pt-4 border-t border-border/50">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-gold font-spaceGrotesk">
              {product.price} EGP
            </span>
            {product.compareAtPrice && (
              <span className="text-[11px] text-text-secondary line-through font-spaceGrotesk">
                {product.compareAtPrice} EGP
              </span>
            )}
          </div>
          <Link
            href={`/product/${product.slug}`}
            className="flex items-center gap-1 text-xs uppercase font-extrabold tracking-wider hover:text-gold transition-colors"
          >
            Order
          </Link>
        </div>
      </div>
    </div>
  );
}
