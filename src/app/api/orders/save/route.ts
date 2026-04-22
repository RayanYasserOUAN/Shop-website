import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/orders/save
 * Replaces save_order.php — saves the order to the database.
 *
 * Expected body:
 * {
 *   items: Array<{ id: number; name: string; price: number; quantity: number; category: string }>,
 *   totalPrice: number,
 *   shipping: number
 * }
 *
 * In a real app this would INSERT into the `orders` table:
 *   orders(customer_id, product_id, quantity, order_date, total_price)
 * using a database client (e.g. Supabase, Prisma, etc.).
 */

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

interface SaveOrderBody {
  items: OrderItem[];
  totalPrice: number;
  shipping: number;
}

export async function POST(request: NextRequest) {
  try {
    // Read session cookie to identify the customer
    const sessionCookie = request.cookies.get('shophub_session');
    let customer: { id: number; email: string; name: string } | null = null;

    if (sessionCookie?.value) {
      try {
        customer = JSON.parse(sessionCookie.value);
      } catch {
        // Cookie parse failed — treat as guest
      }
    }

    const body: SaveOrderBody = await request.json();
    const { items, totalPrice, shipping } = body;

    // Validate order data
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'No items in order.' },
        { status: 400 }
      );
    }

    // Build order records (mirrors `orders` table schema)
    const orderDate = new Date().toISOString();
    const orderRecords = items.map((item) => ({
      customer_id: customer?.id ?? null,
      product_id: item.id,
      product_name: item.name,
      quantity: item.quantity,
      unit_price: item.price,
      order_date: orderDate,
      total_price: item.price * item.quantity,
    }));

    // ─── Database integration point ───────────────────────────────────────────
    // To connect to a real database, replace the block below with your DB call.
    // Example with Supabase:
    //
    //   const { error } = await supabase.from('orders').insert(orderRecords);
    //   if (error) throw error;
    //
    // ─────────────────────────────────────────────────────────────────────────

    // For now, log the order server-side (simulates a successful DB write)
    console.log('[save_order] Order saved:', {
      customer: customer?.email ?? 'guest',
      orderRecords,
      grandTotal: totalPrice + shipping,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Order saved successfully.',
        orderId: `ORD-${Date.now()}`,
        grandTotal: totalPrice + shipping,
        itemCount: items.reduce((s, i) => s + i.quantity, 0),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'Failed to save order. Please try again.' },
      { status: 500 }
    );
  }
}
