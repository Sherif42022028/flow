import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { updateProductStock } from '@/lib/products';

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  if (!verifyAdminSession()) {
    return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { size, stockQuantity } = body;
    const { id } = params;

    if (!size || stockQuantity === undefined) {
      return NextResponse.json({ error: 'Size and stock quantity are required' }, { status: 400 });
    }

    const qty = Number(stockQuantity);
    if (isNaN(qty) || qty < 0) {
      return NextResponse.json({ error: 'Stock quantity must be a non-negative number' }, { status: 400 });
    }

    const success = await updateProductStock(id, size, qty);
    if (!success) {
      return NextResponse.json({ error: 'Product or size variant not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Update failed' }, { status: 500 });
  }
}
