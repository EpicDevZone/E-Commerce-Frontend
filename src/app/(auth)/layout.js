"use client";

import { DASHBOARD_ROUTE, HOME_ROUTE } from "@/constants/routes";
import { ROLE_ADMIN, ROLE_MERCHANT } from "@/constants/userRoles";
import useAuthStore from "@/stores/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function AuthLayout({ children }) {
  const isAuth = useAuthStore((state) => state.isAuth);
  const user = useAuthStore((state) => state.user);

  const router = useRouter();

  useEffect(() => {
    if (isAuth) {
      const roles = Array.isArray(user?.roles) ? user.roles : [];
      if (roles.includes(ROLE_ADMIN) || roles.includes(ROLE_MERCHANT)) {
        router.push(DASHBOARD_ROUTE);
      } else {
        // redirect to homepage
        router.push(HOME_ROUTE);
      }
    }
  }, [isAuth, user, router]);

  if (isAuth) return null;

  return (
    <section className="pt-16 flex flex-col items-center justify-center">
      <div className="py-4 px-4 container">
        <div className="grid items-center gap-6 w-full lg:grid-cols-2">
          {children}
          <div className="aspect-71/50 max-lg:w-4/5 mx-auto">
            <img
              src="https://readymadeui.com/images/integration-illus.webp"
              className="w-full object-cover"
              alt="login img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuthLayout;
