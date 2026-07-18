import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getOrders, createOrder } from '@/lib/orders';

export async function GET() {
  if (!verifyAdminSession()) {
    return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
  }

  try {
    const orders = await getOrders();
    return NextResponse.json(orders);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!verifyAdminSession()) {
    return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { customerName, customerPhone, customerAddress, notes, items } = body;

    if (!customerName || !customerPhone || !items || items.length === 0) {
      return NextResponse.json({ error: 'Missing required order fields' }, { status: 400 });
    }

    const order = await createOrder({
      customerName,
      customerPhone,
      customerAddress,
      notes,
      items,
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to log order' }, { status: 500 });
  }
}
