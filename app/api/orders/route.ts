import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, paymentMethod } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Items are required" },
        { status: 400 },
      );
    }

    if (!paymentMethod || !["cash", "card"].includes(paymentMethod)) {
      return NextResponse.json(
        { error: "Valid payment method is required" },
        { status: 400 },
      );
    }

    // Calculate total and validate items
    let total = 0;
    const orderItems: Array<{
      menuItemId: number;
      quantity: number;
      customizations: string | null;
    }> = [];

    for (const item of items) {
      const { menuItemId, quantity, customizations } = item;

      if (!menuItemId || !quantity || quantity < 1) {
        return NextResponse.json(
          { error: "Invalid item data" },
          { status: 400 },
        );
      }

      const menuItem = await prisma.menuItem.findUnique({
        where: { id: menuItemId },
      });

      if (!menuItem || !menuItem.available) {
        return NextResponse.json(
          { error: `Menu item ${menuItemId} not available` },
          { status: 400 },
        );
      }

      if (menuItem.stock !== -1 && menuItem.stock < quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${menuItem.name}` },
          { status: 400 },
        );
      }

      total += menuItem.price * quantity;
      orderItems.push({
        menuItemId,
        quantity,
        customizations: customizations ? JSON.stringify(customizations) : null,
      });
    }

    // Create order in transaction
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          total,
          paymentMethod,
          status: "completed", // Assume payment successful for kiosk
          items: {
            create: orderItems,
          },
        },
        include: {
          items: {
            include: {
              menuItem: true,
            },
          },
        },
      });

      // Decrement stock
      for (const item of orderItems) {
        const menuItem = await tx.menuItem.findUnique({
          where: { id: item.menuItemId },
        });
        if (menuItem && menuItem.stock !== -1) {
          await tx.menuItem.update({
            where: { id: item.menuItemId },
            data: { stock: menuItem.stock - item.quantity },
          });
        }
      }

      return newOrder;
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 },
    );
  }
}
