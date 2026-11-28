import Image from "next/image";
import Link from "next/link";

const ProductBanner = () => {
  return (
    <section aria-label="ElectroShop sale" className="bg-slate-950 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="relative isolate mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 shadow-2xl shadow-slate-950/20 ring-1 ring-white/10 lg:min-h-[320px] lg:grid-cols-[0.9fr_1.1fr]">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 -z-10 size-72 rounded-full bg-teal-400/15 blur-3xl" />

        <div className="relative z-10 flex flex-col items-start justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-teal-300/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">
            <span className="size-1.5 rounded-full bg-teal-300" />
            ElectroShop sale
          </span>
          <h1 className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            A little more tech for a lot less.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300 sm:text-base">
            Find your next everyday favorite in our current selection of special offers.
          </p>
          <Link
            href="#clothes"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-teal-950/30 transition hover:-translate-y-0.5 hover:bg-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200"
          >
            Browse products
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
              <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="relative min-h-48 overflow-hidden sm:min-h-64 lg:min-h-[320px] lg:p-6 lg:pl-0">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent lg:bg-gradient-to-r lg:from-slate-900 lg:via-slate-900/15 lg:to-transparent" />
          <div className="absolute inset-3 overflow-hidden rounded-2xl bg-amber-100 shadow-xl ring-1 ring-white/10 sm:inset-5 lg:inset-y-6 lg:left-0 lg:right-6">
            <Image
              src="/assets/image.png"
              alt="Special sale offers with discounts on selected items"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-contain object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductBanner;
