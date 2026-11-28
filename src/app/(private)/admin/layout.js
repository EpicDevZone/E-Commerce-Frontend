"use client";

import { HOME_ROUTE } from "@/constants/routes";
import { ROLE_ADMIN, ROLE_MERCHANT } from "@/constants/userRoles";
import useAuthStore from "@/stores/authStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "./_components/Sidebar";

const AdminLayout = ({ children }) => {
  const user = useAuthStore((state) => state.user);
  const router = useRouter();
  const [hasHydrated, setHasHydrated] = useState(false);
  const roles = Array.isArray(user?.roles) ? user.roles : [];
  const canAccessAdmin =
    roles.includes(ROLE_ADMIN) || roles.includes(ROLE_MERCHANT);

  useEffect(() => {
    const persist = useAuthStore.persist;

    if (persist.hasHydrated()) {
      setHasHydrated(true);
      return;
    }

    return persist.onFinishHydration(() => setHasHydrated(true));
  }, []);

  useEffect(() => {
    if (hasHydrated && !canAccessAdmin) {
      router.replace(HOME_ROUTE);
    }
  }, [canAccessAdmin, hasHydrated, router]);

  return (
    <div>
      {hasHydrated && canAccessAdmin && <Sidebar userRoles={roles} />}
      <div hidden={!hasHydrated || !canAccessAdmin}>
        <div className="px-4 py-3 sm:py-5 sm:ml-64 bg-white dark:bg-gray-900">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
