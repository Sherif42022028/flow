import { Metadata } from 'next';
import { getProductBySlug } from '@/lib/products';
import { ProductDetailsClient } from '@/components/product-details-client';
import Link from 'next/link';
import { ShoppingBag, ArrowLeft } from 'lucide-react';

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return {
      title: 'Product Not Found | FLOW',
    };
  }

  return {
    title: `${product.name} | FLOW`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | FLOW`,
      description: product.shortDescription,
      images: [product.images[0]?.imageUrl || '/images/black oversize.png'],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center flex-grow flex flex-col justify-center">
        <div className="border border-dashed border-border rounded-lg bg-bg-secondary p-8 space-y-6">
          <ShoppingBag className="w-16 h-16 text-gold mx-auto animate-bounce" />
          <h2 className="text-xl font-bold uppercase tracking-wider">Product Not Found</h2>
          <p className="text-xs text-text-secondary">
            The product drop you are looking for does not exist or has been removed from the catalog.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gold hover:bg-gold-hover text-black font-bold uppercase tracking-wider text-xs rounded-full transition-colors w-full justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shop Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-grow">
      <ProductDetailsClient product={product} />
    </div>
  );
}
