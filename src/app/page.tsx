import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '@/lib/mock-data';
import { ProductCard } from '@/components/product-card';

export default function HomePage() {
  // Grab featured products
  const featuredProducts = MOCK_PRODUCTS.filter(p => p.isFeatured);

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="FLOW Streetwear Banner"
            fill
            priority
            className="object-cover object-center scale-105 filter brightness-[0.4] transition-all duration-700"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white space-y-6">
          <span className="inline-block text-gold text-xs uppercase font-extrabold tracking-[0.25em] px-4 py-2 border border-gold/30 rounded-full bg-black/45 backdrop-blur-sm animate-pulse">
            New Drop Available Now
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight uppercase leading-none">
            Wear The <span className="text-gold">Vibe</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-300 font-medium">
            Premium youth streetwear fashion. Sleek black aesthetics blended with luxury gold embroidery. Order directly and secure your vibe via WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link
              href="/shop"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-gold hover:bg-gold-hover text-black font-bold uppercase tracking-wider text-sm rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-gold/20"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/201035269808"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white hover:border-gold hover:text-gold text-white font-bold uppercase tracking-wider text-sm rounded-full transition-all duration-300"
            >
              Contact Stylist
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50">
          <span className="text-[10px] uppercase font-bold tracking-widest">Scroll</span>
          <div className="w-1 h-8 border border-white/20 rounded-full flex justify-center p-0.5">
            <div className="w-full h-2 bg-gold rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* 2. Categories Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-3xl font-extrabold uppercase tracking-wider">Browse by Category</h2>
          <div className="w-16 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.slug}`}
              className="group relative h-96 overflow-hidden rounded-lg shadow-lg border border-border/40 flex items-end p-6"
            >
              {/* Background image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              </div>

              {/* Text content */}
              <div className="relative z-10 text-white space-y-2">
                <h3 className="text-2xl font-bold uppercase tracking-wide group-hover:text-gold transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-300 line-clamp-2">
                  {category.description}
                </p>
                <span className="inline-flex items-center gap-1 text-[10px] uppercase font-extrabold tracking-widest text-gold mt-2 group-hover:underline">
                  Shop Now <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Section */}
      <section className="bg-bg-secondary/45 border-y border-border py-20 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <div className="text-left space-y-2">
              <h2 className="text-3xl font-extrabold uppercase tracking-wider">Trending Now</h2>
              <p className="text-sm text-text-secondary">Curated items from our latest collection drops.</p>
            </div>
            <Link
              href="/shop"
              className="flex items-center gap-2 px-5 py-2.5 border border-gold text-gold hover:bg-gold hover:text-black font-bold uppercase tracking-wider text-xs rounded-full transition-all duration-300"
            >
              View Full Shop
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={MOCK_CATEGORIES.find(c => c.id === product.categoryId)?.name}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Brand Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <Star className="w-8 h-8 text-gold mx-auto animate-spin" style={{ animationDuration: '6s' }} />
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest leading-tight">
            Designed for the bold. <br />
            Crafted for the youth.
          </h2>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed">
            At FLOW, we believe in fashion without constraints. Our collections focus on high contrast designs, featuring gold typography and illustrations laid down on heavy-duty fabrics. By avoiding automated checkouts, we ensure a premium personal shopper experience directly over WhatsApp, verifying size fits and giving you personalized service.
          </p>
          <div className="pt-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs uppercase font-extrabold tracking-widest hover:text-gold hover:underline transition-colors"
            >
              Read Our Full Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
