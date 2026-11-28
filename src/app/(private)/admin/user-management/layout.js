"use client";

import { DASHBOARD_ROUTE } from "@/constants/routes";
import { ROLE_ADMIN } from "@/constants/userRoles";
import useAuthStore from "@/stores/authStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const UserManagementLayout = ({ children }) => {
  const user = useAuthStore((state) => state.user);
  const router = useRouter();
  const [hasHydrated, setHasHydrated] = useState(false);
  const isAdmin = Array.isArray(user?.roles) && user.roles.includes(ROLE_ADMIN);

  useEffect(() => {
    const persist = useAuthStore.persist;

    if (persist.hasHydrated()) {
      setHasHydrated(true);
      return;
    }

    return persist.onFinishHydration(() => setHasHydrated(true));
  }, []);

  useEffect(() => {
    if (hasHydrated && !isAdmin) {
      router.replace(DASHBOARD_ROUTE);
    }
  }, [hasHydrated, isAdmin, router]);

  return <div hidden={!hasHydrated || !isAdmin}>{children}</div>;
};

export default UserManagementLayout;
