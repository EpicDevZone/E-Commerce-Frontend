"use client";

import { getProducts } from "@/api/products";
import { getAllOrders, getOrdersByMerchant } from "@/api/private/orders";
import { getAllUsers } from "@/api/private/users";
import {
  ADD_PRODUCT_ROUTE,
  ORDER_MANAGEMENT_ROUTE,
  PRODUCT_MANAGEMENT_ROUTE,
  USER_MANAGEMENT_ROUTE,
} from "@/constants/routes";
import { ROLE_ADMIN, ROLE_MERCHANT } from "@/constants/userRoles";
import useAuthStore from "@/stores/authStore";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  FaArrowRight,
  FaBagShopping,
  FaBox,
  FaChartLine,
  FaClock,
  FaPlus,
  FaUsers,
} from "react-icons/fa6";

const money = (value) =>
  `Rs. ${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const orderTotal = (order) => Number(order?.totalPrice ?? order?.total ?? 0);
const orderDate = (order) => {
  const date = new Date(order?.createdAt || order?.updatedAt || "");
  return Number.isNaN(date.getTime()) ? null : date;
};

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const [hydrated, setHydrated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  const roles = Array.isArray(user?.roles) ? user.roles : [];
  const isAdmin = roles.includes(ROLE_ADMIN);
  const isMerchant = roles.includes(ROLE_MERCHANT);

  useEffect(() => {
    const persist = useAuthStore.persist;
    if (persist.hasHydrated()) {
      setHydrated(true);
      return;
    }
    return persist.onFinishHydration(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated || (!isAdmin && !isMerchant)) return;
    let active = true;
    setLoading(true);
    setError("");

    const requests = [
      (isAdmin ? getAllOrders() : getOrdersByMerchant()).then((data) => {
        if (active) setOrders(Array.isArray(data) ? data : []);
      }),
      getProducts().then((data) => {
        if (active) setProducts(Array.isArray(data) ? data : []);
      }),
    ];
    if (isAdmin) {
      requests.push(
        getAllUsers().then((data) => {
          if (active) setUsers(Array.isArray(data) ? data : []);
        }),
      );
    }

    Promise.allSettled(requests).then((results) => {
      if (!active) return;
      const failed = results.find((result) => result.status === "rejected");
      if (failed) {
        setError(
          failed.reason?.response?.data?.message ||
            failed.reason?.message ||
            "Dashboard data could not be fully loaded.",
        );
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [hydrated, isAdmin, isMerchant]);

  const summary = useMemo(() => {
    const today = new Date();
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const monthlyOrders = orders.filter((order) => {
      const date = orderDate(order);
      return date && date >= monthStart;
    });
    const openOrders = orders.filter((order) =>
      ["PENDING", "PROCESSING", "CONFIRMED"].includes(
        String(order.status || "").toUpperCase(),
      ),
    ).length;
    return {
      revenue: monthlyOrders.reduce((total, order) => total + orderTotal(order), 0),
      monthlyOrders: monthlyOrders.length,
      openOrders,
    };
  }, [orders]);

  const dailySales = useMemo(() => {
    const today = new Date();
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      date.setHours(0, 0, 0, 0);
      const total = orders.reduce((sum, order) => {
        const dateCreated = orderDate(order);
        return dateCreated?.toDateString() === date.toDateString()
          ? sum + orderTotal(order)
          : sum;
      }, 0);
      return {
        date,
        total,
        label: date.toLocaleDateString("en", { weekday: "short" }),
      };
    });
    const peak = Math.max(...days.map(({ total }) => total), 1);
    return days.map((day) => ({ ...day, height: Math.max((day.total / peak) * 100, 3) }));
  }, [orders]);

  const recentOrders = [...orders]
    .sort((a, b) => (orderDate(b)?.getTime() || 0) - (orderDate(a)?.getTime() || 0))
    .slice(0, 5);
  const lowStockProducts = products.filter((product) => Number(product.stock) < 10);

  if (!hydrated || loading) {
    return (
      <div className="mx-auto max-w-screen-2xl space-y-5" aria-label="Loading dashboard">
        <div className="h-16 animate-pulse rounded bg-gray-100 dark:bg-gray-800" />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => <div key={index} className="h-28 animate-pulse rounded border border-gray-100 bg-gray-50 dark:border-gray-700 dark:bg-gray-800" />)}
        </div>
        <div className="h-72 animate-pulse rounded border border-gray-100 bg-gray-50 dark:border-gray-700 dark:bg-gray-800" />
      </div>
    );
  }

  const greetingName = user?.name?.trim()?.split(/\s+/)[0] || (isAdmin ? "Admin" : "there");

  return (
    <div className="mx-auto max-w-screen-2xl space-y-6 py-1 text-gray-900 dark:text-gray-100">
      <header className="flex flex-col gap-4 border-b border-gray-200 pb-5 dark:border-gray-700 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-medium">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Welcome back, {greetingName}. Here&apos;s your store activity.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={ORDER_MANAGEMENT_ROUTE} className="inline-flex items-center rounded-md border border-gray-300 px-3.5 py-2 text-sm font-medium hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800">
            View orders
          </Link>
          <Link href={ADD_PRODUCT_ROUTE} className="inline-flex items-center gap-2 rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-white hover:opacity-90">
            <FaPlus className="text-xs" /> Add product
          </Link>
        </div>
      </header>

      {error && (
        <p role="status" className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          {error} Some figures may be incomplete.
        </p>
      )}

      <section aria-label="Store summary" className="grid overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryItem Icon={FaChartLine} label="Revenue this month" value={money(summary.revenue)} note="Based on orders placed this month" />
        <SummaryItem Icon={FaBagShopping} label="Orders this month" value={summary.monthlyOrders.toLocaleString()} note="All statuses" />
        <SummaryItem Icon={isAdmin ? FaUsers : FaBox} label={isAdmin ? "Users" : "Products"} value={(isAdmin ? users.length : products.length).toLocaleString()} note={isAdmin ? "Registered accounts" : `${lowStockProducts.length} with fewer than 10 in stock`} />
        <SummaryItem Icon={FaClock} label="Open orders" value={summary.openOrders.toLocaleString()} note="Pending, processing or confirmed" />
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800 xl:col-span-2">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-700">
            <div>
            <h2 className="font-medium">Sales</h2>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Daily order totals for the last 7 days</p>
            </div>
            <span className="text-xs text-gray-400">{money(dailySales.reduce((sum, day) => sum + day.total, 0))} total</span>
          </div>
          <div className="px-5 pb-4 pt-5">
            <div className="flex h-44 items-end gap-3 border-b border-gray-200 dark:border-gray-600 sm:gap-5">
              {dailySales.map((day) => (
                <div key={day.label + day.date.toISOString()} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className="flex h-full w-full items-end justify-center" title={`${day.label}: ${money(day.total)}`}>
                    <div className="w-full max-w-12 rounded-t-sm bg-primary/80" style={{ height: `${day.height}%` }} />
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{day.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
          <div className="border-b border-gray-100 px-5 py-4 dark:border-gray-700">
            <h2 className="font-medium">Store management</h2>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Go to a section</p>
          </div>
          <nav className="divide-y divide-gray-100 dark:divide-gray-700">
            <ManagementLink href={PRODUCT_MANAGEMENT_ROUTE} label="Products" detail={`${products.length} in catalog`} />
            <ManagementLink href={ORDER_MANAGEMENT_ROUTE} label="Orders" detail={`${summary.openOrders} open`} />
            {isAdmin && <ManagementLink href={USER_MANAGEMENT_ROUTE} label="Users" detail={`${users.length} registered`} />}
          </nav>
          {!isAdmin && lowStockProducts.length > 0 && (
            <div className="border-t border-gray-100 px-5 py-4 text-sm dark:border-gray-700">
              <p className="font-medium text-amber-700 dark:text-amber-300">Stock needs attention</p>
              <p className="mt-1 text-gray-500 dark:text-gray-400">{lowStockProducts.length} products have fewer than 10 units.</p>
              <Link href={PRODUCT_MANAGEMENT_ROUTE} className="mt-2 inline-block text-sm font-medium text-primary hover:underline">Review products</Link>
            </div>
          )}
        </aside>
      </section>

      <section className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-700">
          <div>
            <h2 className="font-medium">Recent orders</h2>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">Latest orders received</p>
          </div>
          <Link href={ORDER_MANAGEMENT_ROUTE} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            See all <FaArrowRight className="text-xs" />
          </Link>
        </div>
        {recentOrders.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-gray-50 text-xs font-medium text-gray-500 dark:bg-gray-700/50 dark:text-gray-300">
                <tr>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {recentOrders.map((order) => {
                  const status = String(order.status || "Unknown");
                  const statusClass = ["DELIVERED", "COMPLETED"].includes(status.toUpperCase())
                    ? "text-green-700 dark:text-green-400"
                    : ["CANCELLED", "CANCELED"].includes(status.toUpperCase())
                      ? "text-red-700 dark:text-red-400"
                      : "text-amber-700 dark:text-amber-400";
                  const date = orderDate(order);
                  return (
                    <tr key={order._id || order.orderNumber} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                      <td className="whitespace-nowrap px-5 py-3.5 font-medium">#{order.orderNumber || order._id?.slice(-6) || "—"}</td>
                      <td className="px-5 py-3.5 text-gray-600 dark:text-gray-300">{order.user?.name || order.customer?.name || "Customer"}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-gray-500 dark:text-gray-400">{date ? date.toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" }) : "—"}</td>
                      <td className={`px-5 py-3.5 font-medium capitalize ${statusClass}`}>{status.toLowerCase()}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium">{money(orderTotal(order))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="px-5 py-10 text-center text-sm text-gray-500 dark:text-gray-400">No orders have been placed yet.</p>
        )}
      </section>
    </div>
  );
}

function SummaryItem({ Icon, label, value, note }) {
  return (
    <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-700 sm:border-r xl:border-b-0 last:border-r-0">
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Icon className="text-xs text-primary" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <p className="mt-2 text-2xl font-medium">{value}</p>
      <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">{note}</p>
    </div>
  );
}

function ManagementLink({ href, label, detail }) {
  return (
    <Link href={href} className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/30">
      <span className="text-sm font-medium">{label}</span>
      <span className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">{detail}<FaArrowRight className="text-[10px]" /></span>
    </Link>
  );
}
