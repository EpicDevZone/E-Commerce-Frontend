import { PRODUCTS_ROUTE } from "@/constants/routes";
import Image from "next/image";
import Link from "next/link";
import AddToCart from "./AddToCart";

function ProductCard({ product }) {
  const { name, brand, price, imageUrls = [], _id: id } = product;
  const productHref = `${PRODUCTS_ROUTE}/${id}`;

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,23,42,0.12)] dark:border-gray-700 dark:bg-gray-800">
      <Link href={productHref} className="relative block overflow-hidden bg-slate-50 p-4 dark:bg-gray-900">
        <Image
          src={imageUrls[0] || "/assets/images/placeholder.png"}
          alt={name}
          className="h-60 w-full rounded-2xl object-contain transition-transform duration-500 group-hover:scale-105"
          height={400}
          width={600}
        />
        {brand && (
          <span className="absolute left-7 top-7 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm dark:bg-gray-800/90 dark:text-gray-200">
            {brand}
          </span>
        )}
      </Link>
      <div className="px-5 pb-5 pt-4">
        <Link href={productHref}>
          <h4 className="line-clamp-1 text-lg font-semibold text-slate-900 transition-colors group-hover:text-primary dark:text-white">
            {name}
          </h4>
        </Link>
        <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
          <span className="text-amber-400" aria-label="5 out of 5 stars">★★★★★</span>{" "}
          <span>(326 reviews)</span>
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <h5 className="text-xl font-bold text-slate-900 dark:text-white">Rs. {price}</h5>
          <div className="w-36"><AddToCart product={product} /></div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
