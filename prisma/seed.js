const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const PRODUCTS_TO_SEED = [
  {
    name: 'Black Basic Tee',
    slug: 'black-basic-tee',
    description: 'Premium everyday streetwear basic crewneck. Designed for a sleek, comfortable fit using 100% premium Egyptian cotton.',
    shortDescription: 'Basic streetwear crewneck in deep black.',
    price: 300,
    categorySlug: 'basic-tshirts',
    sku: 'TS-BLK-BSC-01',
    material: '100% Egyptian Cotton, 220 GSM',
    careInstructions: 'Machine wash cold with like colors. Tumble dry low.',
    isFeatured: true,
    isNewArrival: true,
    gender: 'men',
    images: [
      { imageUrl: '/images/black basic1.png', altText: 'Black Basic Tee - Front', isPrimary: true },
      { imageUrl: '/images/balck basic2.png', altText: 'Black Basic Tee - Detail' },
    ],
    sizes: [
      { size: 'S', stockQuantity: 20 },
      { size: 'M', stockQuantity: 25 },
      { size: 'L', stockQuantity: 20 },
      { size: 'XL', stockQuantity: 15 },
    ],
    colors: [
      { colorName: 'Black', hexCode: '#000000' },
    ],
  },
  {
    name: 'White Basic Tee',
    slug: 'white-basic-tee',
    description: 'Ultra-soft white streetwear basic crewneck. Perfect layering piece or standalone basic. Crafted from clean, durable premium cotton.',
    shortDescription: 'Basic streetwear crewneck in bright white.',
    price: 300,
    categorySlug: 'basic-tshirts',
    sku: 'TS-WHT-BSC-02',
    material: '100% Egyptian Cotton, 220 GSM',
    careInstructions: 'Machine wash cold with like colors. Tumble dry low.',
    isFeatured: true,
    isNewArrival: true,
    gender: 'men',
    images: [
      { imageUrl: '/images/white basic1.png', altText: 'White Basic Tee - Front', isPrimary: true },
      { imageUrl: '/images/white basic 2.png', altText: 'White Basic Tee - Alternate' },
      { imageUrl: '/images/white basic 3.png', altText: 'White Basic Tee - Detail' },
    ],
    sizes: [
      { size: 'S', stockQuantity: 25 },
      { size: 'M', stockQuantity: 30 },
      { size: 'L', stockQuantity: 25 },
      { size: 'XL', stockQuantity: 15 },
    ],
    colors: [
      { colorName: 'White', hexCode: '#FFFFFF' },
    ],
  },
  {
    name: 'Black Oversize Tshirt',
    slug: 'black-oversize-tshirt',
    description: 'Premium heavyweight oversized streetwear t-shirt. Features a relaxed silhouette, dropped shoulders, and premium crewneck collar for a luxury feel.',
    shortDescription: 'Heavyweight oversized t-shirt in deep black.',
    price: 500,
    categorySlug: 'oversized-tshirts',
    sku: 'TS-BLK-OVS-03',
    material: '100% Combed Cotton, 240 GSM',
    careInstructions: 'Wash inside out in cold water. Lay flat to dry.',
    isFeatured: true,
    isNewArrival: false,
    gender: 'men',
    images: [
      { imageUrl: '/images/black oversize.png', altText: 'Black Oversize Tshirt - Front', isPrimary: true },
      { imageUrl: '/images/balck oversize2.png', altText: 'Black Oversize Tshirt - Back' },
      { imageUrl: '/images/black oversize3.png', altText: 'Black Oversize Tshirt - Detail' },
      { imageUrl: '/images/black ovesize4r.png', altText: 'Black Oversize Tshirt - Texture' },
    ],
    sizes: [
      { size: 'S', stockQuantity: 15 },
      { size: 'M', stockQuantity: 25 },
      { size: 'L', stockQuantity: 20 },
      { size: 'XL', stockQuantity: 12 },
    ],
    colors: [
      { colorName: 'Black', hexCode: '#000000' },
    ],
  },
  {
    name: 'White Oversize Tshirt',
    slug: 'white-oversize-tshirt',
    description: 'Crisp white heavyweight oversized streetwear t-shirt. Finished with premium ribbed crewneck collar and dropped shoulders.',
    shortDescription: 'Heavyweight oversized t-shirt in clean white.',
    price: 500,
    categorySlug: 'oversized-tshirts',
    sku: 'TS-WHT-OVS-04',
    material: '100% Combed Cotton, 240 GSM',
    careInstructions: 'Wash inside out in cold water. Lay flat to dry.',
    isFeatured: true,
    isNewArrival: false,
    gender: 'men',
    images: [
      { imageUrl: '/images/white oversize1.png', altText: 'White Oversize Tshirt - Front', isPrimary: true },
      { imageUrl: '/images/white oversize2.png', altText: 'White Oversize Tshirt - Alternate' },
      { imageUrl: '/images/white oversize3.png', altText: 'White Oversize Tshirt - Detail' },
      { imageUrl: '/images/white oversize 4.png', altText: 'White Oversize Tshirt - Fit View' },
      { imageUrl: '/images/white oversize 5.png', altText: 'White Oversize Tshirt - Fabric' },
    ],
    sizes: [
      { size: 'S', stockQuantity: 10 },
      { size: 'M', stockQuantity: 20 },
      { size: 'L', stockQuantity: 18 },
      { size: 'XL', stockQuantity: 8 },
    ],
    colors: [
      { colorName: 'White', hexCode: '#FFFFFF' },
    ],
  },
  {
    name: 'Olive Oversize Tshirt',
    slug: 'olive-oversize-tshirt',
    description: 'Earth-toned olive green oversized streetwear t-shirt. High-density cotton blend designed for supreme comfort and durability.',
    shortDescription: 'Heavyweight oversized t-shirt in olive green.',
    price: 500,
    categorySlug: 'oversized-tshirts',
    sku: 'TS-OLV-OVS-05',
    material: '100% Combed Cotton, 240 GSM',
    careInstructions: 'Machine wash cold inside out. Flat dry.',
    isFeatured: false,
    isNewArrival: true,
    gender: 'men',
    images: [
      { imageUrl: '/images/olive oversize1.png', altText: 'Olive Oversize Tshirt - Front', isPrimary: true },
      { imageUrl: '/images/olive oversize2.png', altText: 'Olive Oversize Tshirt - Back' },
    ],
    sizes: [
      { size: 'S', stockQuantity: 12 },
      { size: 'M', stockQuantity: 15 },
      { size: 'L', stockQuantity: 15 },
      { size: 'XL', stockQuantity: 10 },
    ],
    colors: [
      { colorName: 'Olive Green', hexCode: '#556B2F' },
    ],
  },
  {
    name: 'Black Women Tshirt',
    slug: 'black-women-tshirt',
    description: 'Premium black streetwear t-shirt tailored specifically for women. Features a flattering crop/relaxed fit with extra soft cotton feel.',
    shortDescription: 'Women black streetwear t-shirt.',
    price: 450,
    categorySlug: 'oversized-tshirts',
    sku: 'TS-BLK-WMN-06',
    material: '100% Premium Cotton, 200 GSM',
    careInstructions: 'Wash cold inside out. Tumble dry low.',
    isFeatured: false,
    isNewArrival: true,
    gender: 'women',
    images: [
      { imageUrl: '/images/black women1.png', altText: 'Black Women Tshirt - Front', isPrimary: true },
      { imageUrl: '/images/balck women2.png', altText: 'Black Women Tshirt - Back' },
    ],
    sizes: [
      { size: 'S', stockQuantity: 15 },
      { size: 'M', stockQuantity: 20 },
      { size: 'L', stockQuantity: 15 },
    ],
    colors: [
      { colorName: 'Black', hexCode: '#000000' },
    ],
  },
  {
    name: 'White Women Tshirt',
    slug: 'white-women-tshirt',
    description: 'Clean white streetwear t-shirt tailored for women. Features a relaxed cropped style with cozy warmth and premium finishings.',
    shortDescription: 'Women white streetwear t-shirt.',
    price: 450,
    categorySlug: 'oversized-tshirts',
    sku: 'TS-WHT-WMN-07',
    material: '100% Premium Cotton, 200 GSM',
    careInstructions: 'Wash cold inside out. Tumble dry low.',
    isFeatured: false,
    isNewArrival: false,
    gender: 'women',
    images: [
      { imageUrl: '/images/white women 1.png', altText: 'White Women Tshirt - Front', isPrimary: true },
      { imageUrl: '/images/white women 2.png', altText: 'White Women Tshirt - Back' },
    ],
    sizes: [
      { size: 'S', stockQuantity: 12 },
      { size: 'M', stockQuantity: 18 },
      { size: 'L', stockQuantity: 12 },
    ],
    colors: [
      { colorName: 'White', hexCode: '#FFFFFF' },
    ],
  },
  {
    name: 'Olive Women Tshirt',
    slug: 'olive-women-tshirt',
    description: 'Cozy olive green streetwear t-shirt for women. Features custom panels, dropped shoulder lines, and premium gold accents.',
    shortDescription: 'Women olive green streetwear t-shirt.',
    price: 450,
    categorySlug: 'oversized-tshirts',
    sku: 'TS-OLV-WMN-08',
    material: '100% Premium Cotton, 200 GSM',
    careInstructions: 'Machine wash cold inside out. Flat dry.',
    isFeatured: false,
    isNewArrival: false,
    gender: 'women',
    images: [
      { imageUrl: '/images/olive women 1.png', altText: 'Olive Women Tshirt - Front', isPrimary: true },
      { imageUrl: '/images/olive women 2.png', altText: 'Olive Women Tshirt - Back' },
    ],
    sizes: [
      { size: 'S', stockQuantity: 10 },
      { size: 'M', stockQuantity: 15 },
      { size: 'L', stockQuantity: 10 },
    ],
    colors: [
      { colorName: 'Olive Green', hexCode: '#556B2F' },
    ],
  },
  {
    name: 'Red Women Tshirt',
    slug: 'red-women-tshirt',
    description: 'Vibrant crimson red t-shirt tailored for women. Made from ultra-soft heavy cotton, designed to stand out with bold aesthetics and comfort.',
    shortDescription: 'Women crimson red streetwear t-shirt.',
    price: 450,
    categorySlug: 'oversized-tshirts',
    sku: 'TS-RED-WMN-09',
    material: '100% Premium Cotton, 200 GSM',
    careInstructions: 'Wash inside out in cold water. Lay flat to dry.',
    isFeatured: true,
    isNewArrival: true,
    gender: 'women',
    images: [
      { imageUrl: '/images/red women1.png', altText: 'Red Women Tshirt - Front', isPrimary: true },
      { imageUrl: '/images/red women2.png', altText: 'Red Women Tshirt - Detail' },
      { imageUrl: '/images/red women3.png', altText: 'Red Women Tshirt - Fit' },
      { imageUrl: '/images/red women4.png', altText: 'Red Women Tshirt - Back' },
      { imageUrl: '/images/red women 5.png', altText: 'Red Women Tshirt - Fabric close-up' },
    ],
    sizes: [
      { size: 'S', stockQuantity: 10 },
      { size: 'M', stockQuantity: 14 },
      { size: 'L', stockQuantity: 12 },
    ],
    colors: [
      { colorName: 'Crimson Red', hexCode: '#8B0000' },
    ],
  },
];

async function main() {
  console.log('Seeding database...');
  
  // 1. Create Default Admin User
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@brand.com';
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH || '$2b$10$7FkL76iQwyPh8dsjeS92y.nDofurG2ATr1J94oarlyp4a2wS1om0C'; // adminpassword

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash: adminPasswordHash,
    },
    create: {
      email: adminEmail,
      passwordHash: adminPasswordHash,
      fullName: 'Head Administrator',
      role: 'admin',
      isActive: true,
    },
  });
  console.log(`Admin user seeded: ${admin.email}`);

  // 2. Create Categories
  const catHoodies = await prisma.category.upsert({
    where: { slug: 'oversized-tshirts' },
    update: {},
    create: {
      name: 'Oversized Tees',
      slug: 'oversized-tshirts',
      description: 'Premium heavyweight oversized streetwear t-shirts.',
      imageUrl: '/images/black oversize.png',
      sortOrder: 1,
    },
  });

  const catTees = await prisma.category.upsert({
    where: { slug: 'basic-tshirts' },
    update: {},
    create: {
      name: 'Basic Tees',
      slug: 'basic-tshirts',
      description: '100% Egyptian cotton crewnecks with bold typography.',
      imageUrl: '/images/black basic1.png',
      sortOrder: 2,
    },
  });

  console.log('Categories seeded.');

  const categoryMap = {
    'oversized-tshirts': catHoodies.id,
    'basic-tshirts': catTees.id,
  };

  // Delete all existing products in DB first to ensure we clean up extra templates/categories
  console.log('Cleaning up old products and categories from DB...');
  await prisma.productImage.deleteMany({});
  await prisma.productSize.deleteMany({});
  await prisma.productColor.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.review.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});

  // Re-seed clean categories since we deleted them
  const newCatOversize = await prisma.category.create({
    data: {
      name: 'Oversized Tees',
      slug: 'oversized-tshirts',
      description: 'Premium heavyweight oversized streetwear t-shirts.',
      imageUrl: '/images/black oversize.png',
      sortOrder: 1,
    }
  });

  const newCatBasic = await prisma.category.create({
    data: {
      name: 'Basic Tees',
      slug: 'basic-tshirts',
      description: '100% Egyptian cotton crewnecks with bold typography.',
      imageUrl: '/images/black basic1.png',
      sortOrder: 2,
    }
  });

  const activeCategoryMap = {
    'oversized-tshirts': newCatOversize.id,
    'basic-tshirts': newCatBasic.id,
  };

  // 3. Create Products dynamically
  for (const productData of PRODUCTS_TO_SEED) {
    const categoryId = activeCategoryMap[productData.categorySlug];

    await prisma.product.create({
      data: {
        name: productData.name,
        slug: productData.slug,
        price: productData.price,
        compareAtPrice: null,
        description: productData.description,
        shortDescription: productData.shortDescription,
        sku: productData.sku,
        material: productData.material,
        careInstructions: productData.careInstructions,
        isFeatured: productData.isFeatured || false,
        isNewArrival: productData.isNewArrival || false,
        gender: productData.gender,
        categoryId,
        images: {
          create: productData.images.map((img, idx) => ({
            imageUrl: img.imageUrl,
            altText: img.altText,
            sortOrder: idx,
            isPrimary: img.isPrimary || false
          }))
        },
        sizes: {
          create: productData.sizes.map(sz => ({
            size: sz.size,
            stockQuantity: sz.stockQuantity,
            isAvailable: sz.stockQuantity > 0
          }))
        },
        colors: {
          create: productData.colors.map(col => ({
            colorName: col.colorName,
            hexCode: col.hexCode
          }))
        }
      }
    });
  }

  console.log('Products seeded.');
  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
