import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { updateOrderStatus } from '@/lib/orders';

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  if (!verifyAdminSession()) {
    return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { status } = body;
    const { id } = params;

    if (!status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 });
    }

    const success = await updateOrderStatus(id, status);
    if (!success) {
      return NextResponse.json({ error: 'Order not found or update failed' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Update failed' }, { status: 500 });
  }
}
