import "server-only";
import { Order } from "@/models/Order";
import { Product } from "@/models/Product";
import { User } from "@/models/User";
import { Review } from "@/models/Review";
import { RevenueEntry } from "@/models/RevenueEntry";
import { connectToDatabase } from "@/lib/mongodb";
import {
  getAllTimeRange,
  getLastWeekRange,
  getLastNDaysRange,
  getThisMonthRange,
  getThisWeekRange,
  getTodayRange,
  getYesterdayRange,
  type DateRange,
} from "@/lib/date-ranges";
import { fallbackProducts } from "@/lib/catalog";
import { serializeOrder, type LeanOrder } from "@/lib/services/order.service";
import { serializeProduct, type LeanProduct } from "@/lib/services/product.service";
import type { DashboardStats } from "@/types";

async function sumRevenue(range: DateRange) {
  const [result] = await RevenueEntry.aggregate<{ _id: null; total: number }>([
    { $match: { createdAt: { $gte: range.start, $lt: range.end } } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);
  return result?.total ?? 0;
}

function emptyStats(): DashboardStats {
  return {
    orders: {
      total: 0,
      pending: 0,
      inProgress: 0,
      delivered: 0,
      cancelled: 0,
      returnRequests: 0,
    },
    revenue: { today: 0, yesterday: 0, thisWeek: 0, lastWeek: 0, thisMonth: 0, total: 0 },
    revenueSeries: [],
    totals: { products: 0, customers: 0, lowStock: 0, reviews: 0 },
    recentOrders: [],
    lowStockProducts: fallbackProducts.filter((product) => product.stock <= 5),
    topProducts: [],
  };
}

export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    await connectToDatabase();

    const [
      totalOrders,
      pendingOrders,
      confirmedOrders,
      shippedOrders,
      deliveredOrders,
      cancelledOrders,
      rejectedOrders,
      returnRequests,
      totalProducts,
      totalCustomers,
      totalReviews,
      lowStockDocs,
      recentDocs,
      today,
      yesterday,
      thisWeek,
      lastWeek,
      thisMonth,
      totalRevenue,
      series,
      topProducts,
    ] = await Promise.all([
      Order.countDocuments({}),
      Order.countDocuments({ status: "PENDING" }),
      Order.countDocuments({ status: "CONFIRMED" }),
      Order.countDocuments({ status: "SHIPPED" }),
      Order.countDocuments({ status: "DELIVERED" }),
      Order.countDocuments({ status: "CANCELLED" }),
      Order.countDocuments({ status: "REJECTED" }),
      Order.countDocuments({ status: "RETURN_REQUESTED" }),
      Product.countDocuments({}),
      User.countDocuments({}),
      Review.countDocuments({}),
      Product.find({ isActive: true, stock: { $lte: 5 } })
        .sort({ stock: 1 })
        .limit(6)
        .lean<LeanProduct[]>(),
      Order.find()
        .populate({ path: "user", model: User, select: "name email" })
        .sort({ createdAt: -1 })
        .limit(6)
        .lean<LeanOrder[]>(),
      sumRevenue(getTodayRange()),
      sumRevenue(getYesterdayRange()),
      sumRevenue(getThisWeekRange()),
      sumRevenue(getLastWeekRange()),
      sumRevenue(getThisMonthRange()),
      sumRevenue(getAllTimeRange()),
      RevenueEntry.aggregate<{ day: string; amount: number }>([
        { $match: { createdAt: { $gte: getLastNDaysRange(7).start } } },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            amount: { $sum: "$amount" },
          },
        },
        { $project: { _id: 0, day: "$_id", amount: 1 } },
      ]),
      Order.aggregate<{ _id: string; units: number; revenue: number }>([
        { $match: { status: { $in: ["CONFIRMED", "SHIPPED", "DELIVERED"] } } },
        { $unwind: "$items" },
        {
          $group: {
            _id: "$items.name",
            units: { $sum: "$items.quantity" },
            revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
          },
        },
        { $sort: { units: -1 } },
        { $limit: 5 },
      ]),
    ]);

    const range = getLastNDaysRange(7);
    const seriesMap = new Map(series.map((entry) => [entry.day, entry.amount]));
    const revenueSeries = Array.from({ length: 7 }, (_, index) => {
      const day = new Date(range.start);
      day.setUTCDate(day.getUTCDate() + index);
      const key = day.toISOString().slice(0, 10);
      return {
        label: new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "UTC" }).format(day),
        amount: seriesMap.get(key) ?? 0,
      };
    });

    return {
      orders: {
        total: totalOrders,
        pending: pendingOrders,
        inProgress: confirmedOrders + shippedOrders,
        delivered: deliveredOrders,
        cancelled: cancelledOrders + rejectedOrders,
        returnRequests,
      },
      revenue: {
        today,
        yesterday,
        thisWeek,
        lastWeek,
        thisMonth,
        total: totalRevenue,
      },
      revenueSeries,
      totals: {
        products: totalProducts,
        customers: totalCustomers,
        lowStock: lowStockDocs.length,
        reviews: totalReviews,
      },
      recentOrders: recentDocs.map(serializeOrder),
      lowStockProducts: lowStockDocs.map(serializeProduct),
      topProducts: topProducts.map((product) => ({
        name: product._id,
        units: product.units,
        revenue: product.revenue,
      })),
    };
  } catch {
    return emptyStats();
  }
}
