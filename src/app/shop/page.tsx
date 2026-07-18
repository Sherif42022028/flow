import Link from 'next/link';
import { ArrowRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { getProducts, getCategories } from '@/lib/products';
import { ProductCard } from '@/components/product-card';

interface ShopPageProps {
  searchParams: {
    category?: string;
    size?: string;
    sort?: string;
    q?: string;
    gender?: string;
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  // Resolve filters from URL search params
  const category = searchParams.category || '';
  const size = searchParams.size || '';
  const sort = searchParams.sort || '';
  const search = searchParams.q || '';
  const gender = searchParams.gender || '';

  // Fetch from DB or mock fallback in parallel
  const [products, categories] = await Promise.all([
    getProducts({ category, size, sort, search, gender }),
    getCategories()
  ]);

  const sizes = ['S', 'M', 'L', 'XL', 'One Size'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-grow">
      {/* Page Title */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-4xl font-extrabold uppercase tracking-wider text-foreground">
          The <span className="text-gold">Catalog</span>
        </h1>
        <p className="text-sm text-text-secondary mt-2">
          Browse our signature black & gold premium streetwear drops.
        </p>
      </div>

      {/* Catalog Search & Controls Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Controls (Desktop) */}
        <aside className="space-y-8 bg-bg-secondary p-6 rounded-lg border border-border/80 h-fit lg:sticky lg:top-24">
          <div className="flex items-center justify-between pb-4 border-b border-border/65">
            <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gold" />
              Filters
            </h3>
            {(category || size || search || sort || gender) && (
              <Link
                href="/shop"
                className="text-[10px] uppercase font-extrabold text-gold hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Clear
              </Link>
            )}
          </div>

          {/* Search bar */}
          <form method="GET" action="/shop" className="relative">
            <input
              type="text"
              name="q"
              defaultValue={search}
              placeholder="Search product..."
              className="w-full bg-background border border-border focus:border-gold rounded-md py-2 pl-3 pr-10 text-xs focus:outline-none text-foreground transition-colors duration-300"
            />
            {category && <input type="hidden" name="category" value={category} />}
            {size && <input type="hidden" name="size" value={size} />}
            {sort && <input type="hidden" name="sort" value={sort} />}
            {gender && <input type="hidden" name="gender" value={gender} />}
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-gold">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Gender list filter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary font-semibold">Section (القسم)</h4>
            <div className="flex flex-col space-y-2">
              <Link
                href={{
                  pathname: '/shop',
                  query: { ...searchParams, gender: '' },
                }}
                className={`text-xs font-medium py-1 transition-colors ${
                  !gender ? 'text-gold font-bold' : 'text-foreground hover:text-gold'
                }`}
              >
                All Sections (الكل)
              </Link>
              <Link
                href={{
                  pathname: '/shop',
                  query: { ...searchParams, gender: 'men' },
                }}
                className={`text-xs font-medium py-1 transition-colors ${
                  gender === 'men' ? 'text-gold font-bold' : 'text-foreground hover:text-gold'
                }`}
              >
                Men's Collection (رجالي)
              </Link>
              <Link
                href={{
                  pathname: '/shop',
                  query: { ...searchParams, gender: 'women' },
                }}
                className={`text-xs font-medium py-1 transition-colors ${
                  gender === 'women' ? 'text-gold font-bold' : 'text-foreground hover:text-gold'
                }`}
              >
                Women's Collection (حريمي)
              </Link>
            </div>
          </div>

          {/* Categories list filter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary">Categories</h4>
            <div className="flex flex-col space-y-2">
              <Link
                href={{
                  pathname: '/shop',
                  query: { ...searchParams, category: '' },
                }}
                className={`text-xs font-medium py-1 transition-colors ${
                  !category ? 'text-gold font-bold' : 'text-foreground hover:text-gold'
                }`}
              >
                All Products
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={{
                    pathname: '/shop',
                    query: { ...searchParams, category: cat.slug },
                  }}
                  className={`text-xs font-medium py-1 transition-colors ${
                    category === cat.slug ? 'text-gold font-bold' : 'text-foreground hover:text-gold'
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Sizes filter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary">Sizes</h4>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => {
                const isSelected = size === s;
                return (
                  <Link
                    key={s}
                    href={{
                      pathname: '/shop',
                      query: { ...searchParams, size: isSelected ? '' : s },
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded border transition-all duration-300 ${
                      isSelected
                        ? 'bg-gold border-gold text-black'
                        : 'bg-background border-border text-foreground hover:border-gold hover:text-gold'
                    }`}
                  >
                    {s}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Sort Selector */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary">Sort By</h4>
            <div className="flex flex-col space-y-2">
              <Link
                href={{
                  pathname: '/shop',
                  query: { ...searchParams, sort: '' },
                }}
                className={`text-xs font-medium py-1 transition-colors ${
                  !sort ? 'text-gold font-bold' : 'text-foreground hover:text-gold'
                }`}
              >
                Newest Arrivals
              </Link>
              <Link
                href={{
                  pathname: '/shop',
                  query: { ...searchParams, sort: 'price-asc' },
                }}
                className={`text-xs font-medium py-1 transition-colors ${
                  sort === 'price-asc' ? 'text-gold font-bold' : 'text-foreground hover:text-gold'
                }`}
              >
                Price: Low to High
              </Link>
              <Link
                href={{
                  pathname: '/shop',
                  query: { ...searchParams, sort: 'price-desc' },
                }}
                className={`text-xs font-medium py-1 transition-colors ${
                  sort === 'price-desc' ? 'text-gold font-bold' : 'text-foreground hover:text-gold'
                }`}
              >
                Price: High to Low
              </Link>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <main className="lg:col-span-3">
          {products.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-border rounded-lg bg-bg-secondary/45">
              <RotateCcw className="w-12 h-12 text-gold mx-auto mb-4 animate-spin" style={{ animationDuration: '4s' }} />
              <h3 className="text-lg font-bold uppercase tracking-wider mb-2">No Products Found</h3>
              <p className="text-xs text-text-secondary max-w-sm mx-auto mb-6">
                We couldn't find any products matching your current filter selections. Try clearing filters or search terms.
              </p>
              <Link
                href="/shop"
                className="px-6 py-2.5 bg-gold hover:bg-gold-hover text-black font-bold uppercase tracking-wider text-xs rounded-full transition-colors"
              >
                Reset Filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryName={categories.find(c => c.id === product.categoryId)?.name}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
