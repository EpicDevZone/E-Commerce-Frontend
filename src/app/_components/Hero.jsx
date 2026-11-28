"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { PRODUCTS_ROUTE } from "@/constants/routes";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className="relative flex min-h-[min(780px,calc(100svh-72px))] items-center bg-[url('/assets/images/fashion.jpg')] bg-cover bg-center bg-no-repeat py-20"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/20" />
      <div className="container relative z-10 mx-auto px-4">
        <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.3em] text-teal-200 sm:text-sm">
          ElectroShop · made for everyday
        </p>
        <h1 className="mx-auto max-w-5xl text-center text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl lg:text-8xl">
          {t("hero.title")}
        </h1>
        <p className="mx-auto max-w-2xl py-6 text-center text-base leading-7 text-slate-200 sm:text-lg">
          Discover thoughtfully selected electronics, reliable essentials, and the latest devices for the way you live.
        </p>
        <div className="flex justify-center">
          <Link href={PRODUCTS_ROUTE} className="rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:brightness-105">
            Explore Now!
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
