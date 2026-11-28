"use client";

import { LOGIN_ROUTE } from "@/constants/routes";
import useAuthStore from "@/stores/authStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const PrivateLayout = ({ children }) => {
  const isAuth = useAuthStore((state) => state.isAuth);
  const router = useRouter();
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    const persist = useAuthStore.persist;

    if (persist.hasHydrated()) {
      setHasHydrated(true);
      return;
    }

    return persist.onFinishHydration(() => setHasHydrated(true));
  }, []);

  useEffect(() => {
    if (hasHydrated && !isAuth) {
      router.replace(LOGIN_ROUTE);
    }
  }, [hasHydrated, isAuth, router]);

  return <div>{children}</div>;
};

export default PrivateLayout;
