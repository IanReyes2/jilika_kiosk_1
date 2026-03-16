import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const dateParam = searchParams.get("date");
    const date = dateParam ? new Date(dateParam) : new Date();

    // Set to start of day
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    // End of day
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const orders = await prisma.order.findMany({
      where: {
        createdAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
        status: "completed", // Only completed orders
      },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    let totalSales = 0;
    const orderCount = orders.length;
    const itemsSold: {
      [key: number]: { name: string; quantity: number; revenue: number };
    } = {};

    for (const order of orders) {
      totalSales += order.total;
      for (const item of order.items) {
        const menuItem = item.menuItem;
        if (itemsSold[menuItem.id]) {
          itemsSold[menuItem.id].quantity += item.quantity;
          itemsSold[menuItem.id].revenue += menuItem.price * item.quantity;
        } else {
          itemsSold[menuItem.id] = {
            name: menuItem.name,
            quantity: item.quantity,
            revenue: menuItem.price * item.quantity,
          };
        }
      }
    }

    const itemsSoldArray = Object.values(itemsSold);

    return NextResponse.json({
      date: startOfDay.toISOString().split("T")[0],
      totalSales,
      orderCount,
      itemsSold: itemsSoldArray,
    });
  } catch (error) {
    console.error("Error generating daily report:", error);
    return NextResponse.json(
      { error: "Failed to generate report" },
      { status: 500 },
    );
  }
}
