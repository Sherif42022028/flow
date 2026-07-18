import { db } from './db';
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MockProduct, MockCategory } from './mock-data';

export async function getCategories(): Promise<MockCategory[]> {
  try {
    if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("localhost:5432/youth_clothing")) {
      // Avoid locking up if DB is local placeholder
      return MOCK_CATEGORIES;
    }

    const categories = await db.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });

    if (categories.length === 0) return MOCK_CATEGORIES;

    return categories.map(cat => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description || '',
      imageUrl: cat.imageUrl || '/images/black basic1.png',
    }));
  } catch (error) {
    console.warn("DB getCategories failed, falling back to mock data.", error);
    return MOCK_CATEGORIES;
  }
}

export async function getProducts(filters: {
  category?: string;
  size?: string;
  sort?: string;
  search?: string;
  gender?: string;
}): Promise<MockProduct[]> {
  try {
    if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("localhost:5432/youth_clothing")) {
      throw new Error("Using mock data fallback");
    }

    const { category, size, sort, search, gender } = filters;

    // Build prisma query
    const where: any = { isActive: true };

    if (category) {
      where.category = { slug: category };
    }

    if (gender) {
      where.gender = gender;
    }

    if (size) {
      where.sizes = {
        some: {
          size: size,
          isAvailable: true,
          stockQuantity: { gt: 0 }
        }
      };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { shortDescription: { contains: search, mode: 'insensitive' } },
      ];
    }

    let orderBy: any = { createdAt: 'desc' };
    if (sort === 'price-asc') {
      orderBy = { price: 'asc' };
    } else if (sort === 'price-desc') {
      orderBy = { price: 'desc' };
    }

    const products = await db.product.findMany({
      where,
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        sizes: true,
        colors: true,
        category: true,
      },
      orderBy,
    });

    if (products.length === 0) throw new Error("No products in DB, fallback");

    return products.map(prod => ({
      id: prod.id,
      name: prod.name,
      slug: prod.slug,
      description: prod.description || '',
      shortDescription: prod.shortDescription || '',
      price: Number(prod.price),
      compareAtPrice: prod.compareAtPrice ? Number(prod.compareAtPrice) : null,
      categoryId: prod.categoryId || '',
      sku: prod.sku || '',
      material: prod.material || '',
      careInstructions: prod.careInstructions || '',
      isFeatured: prod.isFeatured,
      isNewArrival: prod.isNewArrival,
      isActive: prod.isActive,
      gender: (prod as any).gender || 'unisex',
      images: prod.images.map(img => ({
        id: img.id,
        imageUrl: img.imageUrl,
        altText: img.altText || prod.name,
      })),
      sizes: prod.sizes.map(sz => ({
        id: sz.id,
        size: sz.size,
        stockQuantity: sz.stockQuantity,
        isAvailable: sz.isAvailable,
      })),
      colors: prod.colors.map(col => ({
        id: col.id,
        colorName: col.colorName,
        hexCode: col.hexCode || '',
        imageUrl: col.imageUrl || undefined,
      })),
    }));
  } catch (error) {
    // Graceful fallback to mock data filtering
    let products = [...MOCK_PRODUCTS];

    const { category, size, sort, search, gender } = filters;

    if (category) {
      const catObj = MOCK_CATEGORIES.find(c => c.slug === category);
      if (catObj) {
        products = products.filter(p => p.categoryId === catObj.id);
      } else {
        products = [];
      }
    }

    if (gender) {
      products = products.filter(p => p.gender === gender);
    }

    if (size) {
      products = products.filter(p =>
        p.sizes.some(s => s.size.toUpperCase() === size.toUpperCase() && s.isAvailable && s.stockQuantity > 0)
      );
    }

    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
      );
    }

    if (sort === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    } else {
      // Default to "newest" or mock order
      // (Mock data has static ids)
    }

    return products;
  }
}

export async function getProductBySlug(slug: string): Promise<MockProduct | null> {
  try {
    if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("localhost:5432/youth_clothing")) {
      throw new Error("Fallback to mock");
    }

    const prod = await db.product.findUnique({
      where: { slug },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        sizes: true,
        colors: true,
      },
    });

    if (!prod) return null;

    return {
      id: prod.id,
      name: prod.name,
      slug: prod.slug,
      description: prod.description || '',
      shortDescription: prod.shortDescription || '',
      price: Number(prod.price),
      compareAtPrice: prod.compareAtPrice ? Number(prod.compareAtPrice) : null,
      categoryId: prod.categoryId || '',
      sku: prod.sku || '',
      material: prod.material || '',
      careInstructions: prod.careInstructions || '',
      isFeatured: prod.isFeatured,
      isNewArrival: prod.isNewArrival,
      isActive: prod.isActive,
      gender: (prod as any).gender || 'unisex',
      images: prod.images.map(img => ({
        id: img.id,
        imageUrl: img.imageUrl,
        altText: img.altText || prod.name,
      })),
      sizes: prod.sizes.map(sz => ({
        id: sz.id,
        size: sz.size,
        stockQuantity: sz.stockQuantity,
        isAvailable: sz.isAvailable,
      })),
      colors: prod.colors.map(col => ({
        id: col.id,
        colorName: col.colorName,
        hexCode: col.hexCode || '',
        imageUrl: col.imageUrl || undefined,
      })),
    };
  } catch (error) {
    const prod = MOCK_PRODUCTS.find(p => p.slug === slug);
    return prod || null;
  }
}

export async function updateProductStock(productId: string, size: string, stockQuantity: number): Promise<boolean> {
  try {
    if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("localhost:5432/youth_clothing")) {
      throw new Error("Fallback mode");
    }

    await db.productSize.updateMany({
      where: {
        productId,
        size,
      },
      data: {
        stockQuantity,
        isAvailable: stockQuantity > 0,
      },
    });

    // Also sync mock data in-memory
    const prod = MOCK_PRODUCTS.find(p => p.id === productId);
    if (prod) {
      const szObj = prod.sizes.find(s => s.size === size);
      if (szObj) {
        szObj.stockQuantity = stockQuantity;
        szObj.isAvailable = stockQuantity > 0;
      }
    }
    return true;
  } catch (error) {
    // In-memory update
    const prod = MOCK_PRODUCTS.find(p => p.id === productId);
    if (prod) {
      const szObj = prod.sizes.find(s => s.size === size);
      if (szObj) {
        szObj.stockQuantity = stockQuantity;
        szObj.isAvailable = stockQuantity > 0;
        return true;
      }
    }
    return false;
  }
}
