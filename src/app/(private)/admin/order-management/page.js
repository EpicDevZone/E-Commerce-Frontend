"use client";

import { getAllOrders, getOrdersByMerchant } from "@/api/private/orders";
import { ROLE_ADMIN, ROLE_MERCHANT } from "@/constants/userRoles";
import useAuthStore from "@/stores/authStore";
import React, { useEffect, useState } from "react";
import OrdersTable from "./_components/Table";

const OrderManagementPage = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [hasHydrated, setHasHydrated] = useState(false);

  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const persist = useAuthStore.persist;

    if (persist.hasHydrated()) {
      setHasHydrated(true);
      return;
    }

    return persist.onFinishHydration(() => setHasHydrated(true));
  }, []);

  useEffect(() => {
    if (!hasHydrated || !user) return;

    const roles = Array.isArray(user.roles) ? user.roles : [];
    const request = roles.includes(ROLE_ADMIN)
      ? getAllOrders()
      : roles.includes(ROLE_MERCHANT)
        ? getOrdersByMerchant()
        : null;

    if (!request) {
      setError("Your account does not have permission to view order management.");
      return;
    }

    request
      .then((orders) => {
        setOrders(Array.isArray(orders) ? orders : []);
      })
      .catch((error) => {
        console.error("Error fetching orders:", error);
        setError(
          error.response?.data?.message ||
            error.message ||
            "Unable to load orders.",
        );
      });
  }, [hasHydrated, user]);

  if (error) {
    return <p className="p-4 text-red-600">Unable to load orders: {error}</p>;
  }

  return <OrdersTable orders={orders} />;
};

export default OrderManagementPage;
