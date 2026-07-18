import { db } from './db';

export interface MockOrderItem {
  id: string;
  productName: string;
  size: string;
  color?: string;
  quantity: number;
  unitPrice: number;
}

export interface MockOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerAddress?: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  totalAmount: number;
  notes?: string;
  createdAt: Date;
  items: MockOrderItem[];
}

// In-memory fallback order storage to keep logging functional even without active PostgreSQL connection
let MOCK_ORDERS: MockOrder[] = [
  {
    id: 'ord-1',
    orderNumber: 'ORD-260718-001',
    customerName: 'Ashraf Mohamed',
    customerPhone: '01035269808',
    customerAddress: 'Nasr City, Cairo',
    status: 'delivered',
    totalAmount: 1850,
    notes: 'Called customer, confirmed size fits well.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    items: [
      { id: 'oi-1-1', productName: 'Onyx Gold Hoodie', size: 'L', color: 'Black & Gold', quantity: 1, unitPrice: 1200 },
      { id: 'oi-1-2', productName: 'Gilded Obsidian Tee', size: 'L', color: 'Obsidian Black', quantity: 1, unitPrice: 650 },
    ],
  },
  {
    id: 'ord-2',
    orderNumber: 'ORD-260718-002',
    customerName: 'Youssef Ali',
    customerPhone: '01224567890',
    customerAddress: 'Smouha, Alexandria',
    status: 'pending',
    totalAmount: 1200,
    notes: 'Verify height and weight before shipping.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    items: [
      { id: 'oi-2-1', productName: 'Onyx Gold Hoodie', size: 'M', color: 'Black & Gold', quantity: 1, unitPrice: 1200 },
    ],
  },
];

export async function getOrders(): Promise<MockOrder[]> {
  try {
    if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("localhost:5432/youth_clothing")) {
      return MOCK_ORDERS;
    }

    const orders = await db.order.findMany({
      include: {
        items: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    if (orders.length === 0) return MOCK_ORDERS;

    return orders.map(ord => ({
      id: ord.id,
      orderNumber: ord.orderNumber,
      customerName: ord.customerName,
      customerPhone: ord.customerPhone,
      customerAddress: ord.customerAddress || '',
      status: ord.status as any,
      totalAmount: Number(ord.totalAmount),
      notes: ord.notes || '',
      createdAt: ord.createdAt,
      items: ord.items.map(item => ({
        id: item.id,
        productName: item.productName,
        size: item.size,
        color: item.color || '',
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice),
      })),
    }));
  } catch (error) {
    console.warn("DB getOrders failed, fallback to memory orders.", error);
    return MOCK_ORDERS;
  }
}

export async function createOrder(orderData: {
  customerName: string;
  customerPhone: string;
  customerAddress?: string;
  notes?: string;
  items: Omit<MockOrderItem, 'id'>[];
}): Promise<MockOrder> {
  const orderNumber = `ORD-${new Date().toISOString().slice(2,10).replace(/-/g,'')}-${Math.floor(100 + Math.random() * 900)}`;
  const totalAmount = orderData.items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

  try {
    if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("localhost:5432/youth_clothing")) {
      throw new Error("Fallback mode");
    }

    const newOrd = await db.order.create({
      data: {
        orderNumber,
        customerName: orderData.customerName,
        customerPhone: orderData.customerPhone,
        customerAddress: orderData.customerAddress,
        notes: orderData.notes,
        totalAmount,
        status: 'pending',
        items: {
          create: orderData.items.map(item => ({
            productName: item.productName,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.unitPrice * item.quantity,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    const mappedOrder: MockOrder = {
      id: newOrd.id,
      orderNumber: newOrd.orderNumber,
      customerName: newOrd.customerName,
      customerPhone: newOrd.customerPhone,
      customerAddress: newOrd.customerAddress || '',
      status: newOrd.status as any,
      totalAmount: Number(newOrd.totalAmount),
      notes: newOrd.notes || '',
      createdAt: newOrd.createdAt,
      items: newOrd.items.map(item => ({
        id: item.id,
        productName: item.productName,
        size: item.size,
        color: item.color || '',
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice),
      })),
    };

    MOCK_ORDERS = [mappedOrder, ...MOCK_ORDERS];
    return mappedOrder;
  } catch (error) {
    const newOrd: MockOrder = {
      id: `ord-${Math.random().toString(36).slice(2,9)}`,
      orderNumber,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
      customerAddress: orderData.customerAddress,
      status: 'pending',
      totalAmount,
      notes: orderData.notes,
      createdAt: new Date(),
      items: orderData.items.map((item, idx) => ({
        id: `oi-${Math.random().toString(36).slice(2,9)}`,
        ...item,
      })),
    };

    MOCK_ORDERS = [newOrd, ...MOCK_ORDERS];
    return newOrd;
  }
}

export async function updateOrderStatus(orderId: string, status: MockOrder['status']): Promise<boolean> {
  try {
    if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("localhost:5432/youth_clothing")) {
      throw new Error("Fallback mode");
    }

    await db.order.update({
      where: { id: orderId },
      data: { status },
    });

    // Sync in-memory too
    const ordIdx = MOCK_ORDERS.findIndex(o => o.id === orderId);
    if (ordIdx > -1) {
      MOCK_ORDERS[ordIdx].status = status;
    }
    return true;
  } catch (error) {
    const ordIdx = MOCK_ORDERS.findIndex(o => o.id === orderId);
    if (ordIdx > -1) {
      MOCK_ORDERS[ordIdx].status = status;
      return true;
    }
    return false;
  }
}
