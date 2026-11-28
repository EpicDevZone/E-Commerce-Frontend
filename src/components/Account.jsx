import {
  ACCOUNT_ROUTE,
  DASHBOARD_ROUTE,
  LOGIN_ROUTE,
  ORDERS_ROUTE,
} from "@/constants/routes";
import useAuthStore from "@/stores/authStore";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logout from "./Logout";
import { ROLE_CUSTOMER } from "@/constants/userRoles";

const avatarColors = [
  "bg-rose-600",
  "bg-orange-600",
  "bg-amber-600",
  "bg-emerald-600",
  "bg-cyan-700",
  "bg-blue-700",
  "bg-violet-700",
  "bg-fuchsia-700",
];

const Account = () => {
  const [isOpen, setIsOpen] = useState(false);

  const popoverRef = useRef(null);

  const user = useAuthStore((state) => state.user);
  const email = user?.email?.trim() ?? "";
  const colorHash = [...email.toLowerCase()].reduce(
    (hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0,
    0,
  );
  const avatarColor = avatarColors[colorHash % avatarColors.length];

  function handleClickOutside(event) {
    if (popoverRef.current && !popoverRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  }

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={popoverRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={email ? `Open account menu for ${email}` : "Open account menu"}
        aria-expanded={isOpen}
        className="flex items-center gap-2"
      >
        <span
          aria-hidden="true"
          className={`flex size-10 items-center justify-center rounded-full border-2 border-white/70 text-base font-bold uppercase text-white shadow-sm ${avatarColor}`}
        >
          {email.charAt(0) || "?"}
        </span>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg py-4 px-3 z-10 space-y-2">
          <h4>Hi {user?.name}!</h4>
          {user?.roles?.some((role) => role !== ROLE_CUSTOMER) && (
            <Link
              href={DASHBOARD_ROUTE}
              className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700 dark:bg-gray-800 rounded"
            >
              Dashboard
            </Link>
          )}
          <Link
            href={ACCOUNT_ROUTE}
            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700 dark:bg-gray-800 rounded"
          >
            Account Settings
          </Link>
          <Link
            href={ORDERS_ROUTE}
            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700 dark:bg-gray-800 rounded"
          >
            My Orders
          </Link>
          <Logout />
        </div>
      )}
    </div>
  );
};

export default Account;
