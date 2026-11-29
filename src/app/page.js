import Image from "next/image";
import Link from "next/link";
import { CONTACT_ROUTE } from "@/constants/routes";
import Featured from "./_components/Featured";
import Hero from "./_components/Hero";
import Premium from "./_components/Premium";

const partners = [
  { name: "Apple", logo: "/assets/partners/apple.svg" },
  { name: "Samsung", logo: "/assets/partners/samsung.svg" },
  { name: "Sony", logo: "/assets/partners/sony.svg" },
  { name: "Canon", logo: "/assets/partners/canon.svg" },
  { name: "Bose", logo: "/assets/partners/bose.svg" },
  { name: "Logitech", logo: "/assets/partners/logitech.svg" },
  { name: "JBL", logo: "/assets/partners/jbl.svg" },
  { name: "GoPro", logo: "/assets/partners/gopro.svg" },
  { name: "Dell", logo: "/assets/partners/dell.svg" },
  { name: "HP", logo: "/assets/partners/hp.svg" },
  { name: "Lenovo", logo: "/assets/partners/lenovo.svg" },
  { name: "ASUS", logo: "/assets/partners/asus.svg" },
  { name: "LG", logo: "/assets/partners/lg.svg" },
  { name: "Xiaomi", logo: "/assets/partners/xiaomi.svg" },
  { name: "Microsoft", logo: "/assets/partners/microsoft.svg" },
  { name: "Razer", logo: "/assets/partners/razer.svg" },
];

function PartnerGroup({ duplicate = false }) {
  return (
    <div className="partners-group" aria-hidden={duplicate}>
      {partners.map(({ name, logo }) => (
        <div className="partners-card" key={name}>
          {logo ? (
            <Image src={logo} alt={`${name} logo`} width={120} height={42} />
          ) : null}
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Hero />

      <section id="partners" className="partners-section py-16 dark:text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-semibold">
            Our Trusted Partners
          </h2>
          <p className="py-2 text-center text-slate-600 dark:text-slate-300">
            Explore products from brands known for quality and innovation.
          </p>
        </div>
        <div
          className="partners-marquee"
          role="region"
          aria-label="Partner brands"
        >
          <div className="partners-track">
            <PartnerGroup />
            <PartnerGroup duplicate />
          </div>
        </div>
      </section>

      <Featured />
      <Premium />

      <section className="bg-primary py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Need help finding the right tech?
          </h2>
          <p className="mx-auto max-w-2xl py-5 text-gray-100">
            Contact our team for help with products, orders, or payments.
          </p>
          <Link
            href={CONTACT_ROUTE}
            className="rounded-2xl bg-white px-8 py-3 font-semibold text-primary hover:underline dark:bg-gray-800"
          >
            Contact us
          </Link>
        </div>
      </section>

      <section className="bg-slate-50 py-16 dark:bg-gray-950">
        <div className="container mx-auto grid gap-6 px-4 text-center sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-900">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Quality products
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Shop a thoughtful range of electronics and everyday accessories.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-900">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Easy ordering
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Keep track of your cart and order history in one place.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-900">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Helpful support
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Reach out whenever you need assistance with your order.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
