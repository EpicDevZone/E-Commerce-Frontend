"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ABOUT_ROUTE,
  ACCOUNT_ROUTE,
  CART_ROUTE,
  CONTACT_ROUTE,
  HOME_ROUTE,
  LOGIN_ROUTE,
  ORDERS_ROUTE,
  PRODUCTS_ROUTE,
  REGISTER_ROUTE,
  SERVICES_ROUTE,
} from "@/constants/routes";
import useAuthStore from "@/stores/authStore";
import { usePathname } from "next/navigation";

const footerLinkClass =
  "inline-flex items-center text-sm text-slate-400 transition-colors hover:text-teal-300 focus-visible:text-teal-300";

function Footer() {
  const isAuth = useAuthStore((state) => state.isAuth);
  const [year, setYear] = useState(null);
  const pathName = usePathname();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  if (pathName.startsWith("/admin")) return null;

  return (
    <footer className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-44 -z-10 size-[28rem] rounded-full bg-teal-500/10 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-5 pb-7 pt-12 sm:px-8 sm:pt-16 lg:px-10">
        <div className="mb-12 flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-teal-300">
              Find your next favorite
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Good tech. A better everyday.
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Explore useful electronics and essentials, all in one place.
            </p>
          </div>
          <Link
            href={PRODUCTS_ROUTE}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-950/30 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            Shop products
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
              <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          <div className="max-w-sm">
            <Link href={HOME_ROUTE} className="inline-flex items-center gap-3" aria-label="ElectroShop home">
              <span className="flex size-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300 ring-1 ring-inset ring-teal-300/20">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
                  <path d="M13.2 2.8 5.7 13h5.1l-.8 8.2L18.3 11h-5.2l.1-8.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-xl font-bold tracking-tight">Electro<span className="text-teal-300">Shop</span></span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Discover dependable devices and thoughtful picks for the way you live.
            </p>
          </div>

          <nav aria-label="Shop links">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-200">Shop</h2>
            <ul className="space-y-3">
              <li><Link href={PRODUCTS_ROUTE} className={footerLinkClass}>All products</Link></li>
              <li><Link href={CART_ROUTE} className={footerLinkClass}>Shopping cart</Link></li>
              {isAuth && <li><Link href={ORDERS_ROUTE} className={footerLinkClass}>My orders</Link></li>}
            </ul>
          </nav>

          <nav aria-label="Company links">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-200">Explore</h2>
            <ul className="space-y-3">
              <li><Link href={ABOUT_ROUTE} className={footerLinkClass}>About us</Link></li>
              <li><Link href={SERVICES_ROUTE} className={footerLinkClass}>Services</Link></li>
              <li><Link href={CONTACT_ROUTE} className={footerLinkClass}>Contact</Link></li>
            </ul>
          </nav>

          <nav aria-label="Your account">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-200">Your account</h2>
            <ul className="space-y-3">
              <li><Link href={isAuth ? ACCOUNT_ROUTE : LOGIN_ROUTE} className={footerLinkClass}>{isAuth ? "My account" : "Sign in"}</Link></li>
              {!isAuth && <li><Link href={REGISTER_ROUTE} className={footerLinkClass}>Create account</Link></li>}
              <li><Link href={CONTACT_ROUTE} className={footerLinkClass}>Get support</Link></li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year ?? ""} <Link href={HOME_ROUTE} className="text-slate-300 transition hover:text-teal-300">ElectroShop</Link>. All rights reserved.
          </p>
          <p>Made for everyday.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
