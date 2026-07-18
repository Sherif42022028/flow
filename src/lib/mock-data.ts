export interface MockImage {
  id: string;
  imageUrl: string;
  altText: string;
}

export interface MockSize {
  id: string;
  size: string;
  stockQuantity: number;
  isAvailable: boolean;
}

export interface MockColor {
  id: string;
  colorName: string;
  hexCode: string;
  imageUrl?: string;
}

export interface MockProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number | null;
  categoryId: string;
  sku: string;
  material: string;
  careInstructions: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  isActive: boolean;
  images: MockImage[];
  sizes: MockSize[];
  colors: MockColor[];
  gender: string;
}

export interface MockCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
}

export const MOCK_CATEGORIES: MockCategory[] = [
  {
    id: 'cat-1',
    name: 'Oversized Tees',
    slug: 'oversized-tshirts',
    description: 'Premium heavyweight oversized streetwear t-shirts.',
    imageUrl: '/images/black oversize.png',
  },
  {
    id: 'cat-2',
    name: 'Basic Tees',
    slug: 'basic-tshirts',
    description: '100% Egyptian cotton crewnecks with bold typography.',
    imageUrl: '/images/black basic1.png',
  },
];

export const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: 'prod-1',
    name: 'Black Basic Tee',
    slug: 'black-basic-tee',
    description: 'Premium everyday streetwear basic crewneck. Designed for a sleek, comfortable fit using 100% premium Egyptian cotton.',
    shortDescription: 'Basic streetwear crewneck in deep black.',
    price: 300,
    categoryId: 'cat-2',
    sku: 'TS-BLK-BSC-01',
    material: '100% Egyptian Cotton, 220 GSM',
    careInstructions: 'Machine wash cold with like colors. Tumble dry low.',
    isFeatured: true,
    isNewArrival: true,
    isActive: true,
    images: [
      { id: 'img-1-1', imageUrl: '/images/black basic1.png', altText: 'Black Basic Tee - Front' },
      { id: 'img-1-2', imageUrl: '/images/balck basic2.png', altText: 'Black Basic Tee - Detail' },
    ],
    sizes: [
      { id: 'sz-1-1', size: 'S', stockQuantity: 20, isAvailable: true },
      { id: 'sz-1-2', size: 'M', stockQuantity: 25, isAvailable: true },
      { id: 'sz-1-3', size: 'L', stockQuantity: 20, isAvailable: true },
      { id: 'sz-1-4', size: 'XL', stockQuantity: 15, isAvailable: true },
    ],
    colors: [
      { id: 'col-1-1', colorName: 'Black', hexCode: '#000000' },
    ],
    gender: 'men',
  },
  {
    id: 'prod-2',
    name: 'White Basic Tee',
    slug: 'white-basic-tee',
    description: 'Ultra-soft white streetwear basic crewneck. Perfect layering piece or standalone basic. Crafted from clean, durable premium cotton.',
    shortDescription: 'Basic streetwear crewneck in bright white.',
    price: 300,
    categoryId: 'cat-2',
    sku: 'TS-WHT-BSC-02',
    material: '100% Egyptian Cotton, 220 GSM',
    careInstructions: 'Machine wash cold with like colors. Tumble dry low.',
    isFeatured: true,
    isNewArrival: true,
    isActive: true,
    images: [
      { id: 'img-2-1', imageUrl: '/images/white basic1.png', altText: 'White Basic Tee - Front' },
      { id: 'img-2-2', imageUrl: '/images/white basic 2.png', altText: 'White Basic Tee - Alternate' },
      { id: 'img-2-3', imageUrl: '/images/white basic 3.png', altText: 'White Basic Tee - Detail' },
    ],
    sizes: [
      { id: 'sz-2-1', size: 'S', stockQuantity: 25, isAvailable: true },
      { id: 'sz-2-2', size: 'M', stockQuantity: 30, isAvailable: true },
      { id: 'sz-2-3', size: 'L', stockQuantity: 25, isAvailable: true },
      { id: 'sz-2-4', size: 'XL', stockQuantity: 15, isAvailable: true },
    ],
    colors: [
      { id: 'col-2-1', colorName: 'White', hexCode: '#FFFFFF' },
    ],
    gender: 'men',
  },
  {
    id: 'prod-3',
    name: 'Black Oversize Tshirt',
    slug: 'black-oversize-tshirt',
    description: 'Premium heavyweight oversized streetwear t-shirt. Features a relaxed silhouette, dropped shoulders, and premium crewneck collar for a luxury feel.',
    shortDescription: 'Heavyweight oversized t-shirt in deep black.',
    price: 500,
    categoryId: 'cat-1',
    sku: 'TS-BLK-OVS-03',
    material: '100% Combed Cotton, 240 GSM',
    careInstructions: 'Wash inside out in cold water. Lay flat to dry.',
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    images: [
      { id: 'img-3-1', imageUrl: '/images/black oversize.png', altText: 'Black Oversize Tshirt - Front' },
      { id: 'img-3-2', imageUrl: '/images/balck oversize2.png', altText: 'Black Oversize Tshirt - Back' },
      { id: 'img-3-3', imageUrl: '/images/black oversize3.png', altText: 'Black Oversize Tshirt - Detail' },
      { id: 'img-3-4', imageUrl: '/images/black ovesize4r.png', altText: 'Black Oversize Tshirt - Texture' },
    ],
    sizes: [
      { id: 'sz-3-1', size: 'S', stockQuantity: 15, isAvailable: true },
      { id: 'sz-3-2', size: 'M', stockQuantity: 25, isAvailable: true },
      { id: 'sz-3-3', size: 'L', stockQuantity: 20, isAvailable: true },
      { id: 'sz-3-4', size: 'XL', stockQuantity: 12, isAvailable: true },
    ],
    colors: [
      { id: 'col-3-1', colorName: 'Black', hexCode: '#000000' },
    ],
    gender: 'men',
  },
  {
    id: 'prod-4',
    name: 'White Oversize Tshirt',
    slug: 'white-oversize-tshirt',
    description: 'Crisp white heavyweight oversized streetwear t-shirt. Finished with premium ribbed crewneck collar and dropped shoulders.',
    shortDescription: 'Heavyweight oversized t-shirt in clean white.',
    price: 500,
    categoryId: 'cat-1',
    sku: 'TS-WHT-OVS-04',
    material: '100% Combed Cotton, 240 GSM',
    careInstructions: 'Wash inside out in cold water. Lay flat to dry.',
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    images: [
      { id: 'img-4-1', imageUrl: '/images/white oversize1.png', altText: 'White Oversize Tshirt - Front' },
      { id: 'img-4-2', imageUrl: '/images/white oversize2.png', altText: 'White Oversize Tshirt - Alternate' },
      { id: 'img-4-3', imageUrl: '/images/white oversize3.png', altText: 'White Oversize Tshirt - Detail' },
      { id: 'img-4-4', imageUrl: '/images/white oversize 4.png', altText: 'White Oversize Tshirt - Fit View' },
      { id: 'img-4-5', imageUrl: '/images/white oversize 5.png', altText: 'White Oversize Tshirt - Fabric' },
    ],
    sizes: [
      { id: 'sz-4-1', size: 'S', stockQuantity: 10, isAvailable: true },
      { id: 'sz-4-2', size: 'M', stockQuantity: 20, isAvailable: true },
      { id: 'sz-4-3', size: 'L', stockQuantity: 18, isAvailable: true },
      { id: 'sz-4-4', size: 'XL', stockQuantity: 8, isAvailable: true },
    ],
    colors: [
      { id: 'col-4-1', colorName: 'White', hexCode: '#FFFFFF' },
    ],
    gender: 'men',
  },
  {
    id: 'prod-5',
    name: 'Olive Oversize Tshirt',
    slug: 'olive-oversize-tshirt',
    description: 'Earth-toned olive green oversized streetwear t-shirt. High-density cotton blend designed for supreme comfort and durability.',
    shortDescription: 'Heavyweight oversized t-shirt in olive green.',
    price: 500,
    categoryId: 'cat-1',
    sku: 'TS-OLV-OVS-05',
    material: '100% Combed Cotton, 240 GSM',
    careInstructions: 'Machine wash cold inside out. Flat dry.',
    isFeatured: false,
    isNewArrival: true,
    isActive: true,
    images: [
      { id: 'img-5-1', imageUrl: '/images/olive oversize1.png', altText: 'Olive Oversize Tshirt - Front' },
      { id: 'img-5-2', imageUrl: '/images/olive oversize2.png', altText: 'Olive Oversize Tshirt - Back' },
    ],
    sizes: [
      { id: 'sz-5-1', size: 'S', stockQuantity: 12, isAvailable: true },
      { id: 'sz-5-2', size: 'M', stockQuantity: 15, isAvailable: true },
      { id: 'sz-5-3', size: 'L', stockQuantity: 15, isAvailable: true },
      { id: 'sz-5-4', size: 'XL', stockQuantity: 10, isAvailable: true },
    ],
    colors: [
      { id: 'col-5-1', colorName: 'Olive Green', hexCode: '#556B2F' },
    ],
    gender: 'men',
  },
  {
    id: 'prod-6',
    name: 'Black Women Tshirt',
    slug: 'black-women-tshirt',
    description: 'Premium black streetwear t-shirt tailored specifically for women. Features a flattering crop/relaxed fit with extra soft cotton feel.',
    shortDescription: 'Women black streetwear t-shirt.',
    price: 450,
    categoryId: 'cat-1',
    sku: 'TS-BLK-WMN-06',
    material: '100% Premium Cotton, 200 GSM',
    careInstructions: 'Wash cold inside out. Tumble dry low.',
    isFeatured: false,
    isNewArrival: true,
    isActive: true,
    images: [
      { id: 'img-6-1', imageUrl: '/images/black women1.png', altText: 'Black Women Tshirt - Front' },
      { id: 'img-6-2', imageUrl: '/images/balck women2.png', altText: 'Black Women Tshirt - Back' },
    ],
    sizes: [
      { id: 'sz-6-1', size: 'S', stockQuantity: 15, isAvailable: true },
      { id: 'sz-6-2', size: 'M', stockQuantity: 20, isAvailable: true },
      { id: 'sz-6-3', size: 'L', stockQuantity: 15, isAvailable: true },
    ],
    colors: [
      { id: 'col-6-1', colorName: 'Black', hexCode: '#000000' },
    ],
    gender: 'women',
  },
  {
    id: 'prod-7',
    name: 'White Women Tshirt',
    slug: 'white-women-tshirt',
    description: 'Clean white streetwear t-shirt tailored for women. Features a relaxed cropped style with cozy warmth and premium finishings.',
    shortDescription: 'Women white streetwear t-shirt.',
    price: 450,
    categoryId: 'cat-1',
    sku: 'TS-WHT-WMN-07',
    material: '100% Premium Cotton, 200 GSM',
    careInstructions: 'Wash cold inside out. Tumble dry low.',
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    images: [
      { id: 'img-7-1', imageUrl: '/images/white women 1.png', altText: 'White Women Tshirt - Front' },
      { id: 'img-7-2', imageUrl: '/images/white women 2.png', altText: 'White Women Tshirt - Back' },
    ],
    sizes: [
      { id: 'sz-7-1', size: 'S', stockQuantity: 12, isAvailable: true },
      { id: 'sz-7-2', size: 'M', stockQuantity: 18, isAvailable: true },
      { id: 'sz-7-3', size: 'L', stockQuantity: 12, isAvailable: true },
    ],
    colors: [
      { id: 'col-7-1', colorName: 'White', hexCode: '#FFFFFF' },
    ],
    gender: 'women',
  },
  {
    id: 'prod-8',
    name: 'Olive Women Tshirt',
    slug: 'olive-women-tshirt',
    description: 'Cozy olive green streetwear t-shirt for women. Features custom panels, dropped shoulder lines, and premium gold accents.',
    shortDescription: 'Women olive green streetwear t-shirt.',
    price: 450,
    categoryId: 'cat-1',
    sku: 'TS-OLV-WMN-08',
    material: '100% Premium Cotton, 200 GSM',
    careInstructions: 'Machine wash cold inside out. Flat dry.',
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    images: [
      { id: 'img-8-1', imageUrl: '/images/olive women 1.png', altText: 'Olive Women Tshirt - Front' },
      { id: 'img-8-2', imageUrl: '/images/olive women 2.png', altText: 'Olive Women Tshirt - Back' },
    ],
    sizes: [
      { id: 'sz-8-1', size: 'S', stockQuantity: 10, isAvailable: true },
      { id: 'sz-8-2', size: 'M', stockQuantity: 15, isAvailable: true },
      { id: 'sz-8-3', size: 'L', stockQuantity: 10, isAvailable: true },
    ],
    colors: [
      { id: 'col-8-1', colorName: 'Olive Green', hexCode: '#556B2F' },
    ],
    gender: 'women',
  },
  {
    id: 'prod-9',
    name: 'Red Women Tshirt',
    slug: 'red-women-tshirt',
    description: 'Vibrant crimson red t-shirt tailored for women. Made from ultra-soft heavy cotton, designed to stand out with bold aesthetics and comfort.',
    shortDescription: 'Women crimson red streetwear t-shirt.',
    price: 450,
    categoryId: 'cat-1',
    sku: 'TS-RED-WMN-09',
    material: '100% Premium Cotton, 200 GSM',
    careInstructions: 'Wash inside out in cold water. Lay flat to dry.',
    isFeatured: true,
    isNewArrival: true,
    isActive: true,
    images: [
      { id: 'img-9-1', imageUrl: '/images/red women1.png', altText: 'Red Women Tshirt - Front' },
      { id: 'img-9-2', imageUrl: '/images/red women2.png', altText: 'Red Women Tshirt - Detail' },
      { id: 'img-9-3', imageUrl: '/images/red women3.png', altText: 'Red Women Tshirt - Fit' },
      { id: 'img-9-4', imageUrl: '/images/red women4.png', altText: 'Red Women Tshirt - Back' },
      { id: 'img-9-5', imageUrl: '/images/red women 5.png', altText: 'Red Women Tshirt - Fabric close-up' },
    ],
    sizes: [
      { id: 'sz-9-1', size: 'S', stockQuantity: 10, isAvailable: true },
      { id: 'sz-9-2', size: 'M', stockQuantity: 14, isAvailable: true },
      { id: 'sz-9-3', size: 'L', stockQuantity: 12, isAvailable: true },
    ],
    colors: [
      { id: 'col-9-1', colorName: 'Crimson Red', hexCode: '#8B0000' },
    ],
    gender: 'women',
  },
];
