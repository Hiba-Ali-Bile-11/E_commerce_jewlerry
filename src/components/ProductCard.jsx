
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductCard({ product }) {
  const { add } = useCart();
  const { has, toggle } = useWishlist();

  const isFavorite = has(product.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group relative flex h-full flex-col overflow-hidden border border-[#E7DDD2] bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#B59461]/60 hover:shadow-[0_18px_45px_rgba(58,21,43,0.10)]"
    >
      {/* PRODUCT IMAGE */}
      <div className="relative aspect-[4/4.8] overflow-hidden bg-[#F5EFE8]">

        {product.images?.[0] ? (
          <Link
            to={`/product/${product.id}`}
            className="block h-full w-full"
          >
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.style.visibility = "hidden";
              }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </Link>
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="font-serif text-2xl tracking-[4px] text-[#B59461]">
              ELORIA
            </span>
          </div>
        )}

        {/* IMAGE OVERLAY */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3A152B]/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* PRODUCT BADGE */}
        {(product.featured || product.bestseller) && (
          <div className="absolute left-3 top-3 z-10">
            <span className="inline-flex items-center gap-1.5 bg-[#3A152B] px-3 py-2 text-[9px] font-semibold uppercase tracking-[1.7px] text-[#F5EFE8] shadow-sm">
              <span className="h-1 w-1 rounded-full bg-[#B59461]" />
              {product.bestseller ? "Bestseller" : "Featured"}
            </span>
          </div>
        )}

        {/* WISHLIST BUTTON */}
        <button
          type="button"
          aria-label={
            isFavorite ? "Remove from wishlist" : "Add to wishlist"
          }
          onClick={() => toggle(product)}
          className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-all duration-300 ${
            isFavorite
              ? "border-[#4E1E3A] bg-[#4E1E3A] text-white"
              : "border-[#E7DDD2] bg-white/95 text-[#4E1E3A] hover:border-[#B59461] hover:bg-[#B59461] hover:text-white"
          }`}
        >
          <Heart
            size={17}
            strokeWidth={1.7}
            fill={isFavorite ? "currentColor" : "none"}
            className="transition-transform duration-300 hover:scale-110"
          />
        </button>

        {/* QUICK VIEW */}
        <Link
          to={`/product/${product.id}`}
          className="absolute bottom-[66px] left-3 right-3 flex translate-y-3 items-center justify-center gap-2 bg-white/95 px-4 py-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#3A152B] opacity-0 shadow-lg backdrop-blur-sm transition-all duration-500 hover:bg-[#F5EFE8] group-hover:translate-y-0 group-hover:opacity-100"
        >
          View details
          <ArrowUpRight size={14} />
        </Link>

        {/* ADD TO BAG */}
        <button
          type="button"
          onClick={() => add(product)}
          className="absolute bottom-0 left-0 flex w-full translate-y-full items-center justify-center gap-3 bg-[#3A152B] px-4 py-4 text-[10px] font-semibold uppercase tracking-[2px] text-white transition-all duration-500 hover:bg-[#B59461] hover:text-[#3A152B] group-hover:translate-y-0"
        >
          <ShoppingBag size={16} strokeWidth={1.7} />
          Add to bag
        </button>
      </div>

      {/* PRODUCT INFORMATION */}
      <div className="flex flex-1 flex-col px-4 pb-5 pt-5 sm:px-5 sm:pb-6">

        {/* CATEGORY AND RATING */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="truncate text-[9px] font-semibold uppercase tracking-[1.8px] text-[#A18C7B]">
            {product.category}
          </span>

          {product.rating != null && (
            <span className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#8B765D]">
              <Star
                size={12}
                fill="#B59461"
                stroke="#B59461"
              />
              {Number(product.rating).toFixed(1)}
            </span>
          )}
        </div>

        {/* PRODUCT NAME */}
        <Link
          to={`/product/${product.id}`}
          className="line-clamp-2 min-h-[48px] font-serif text-[19px] leading-snug text-[#3A152B] transition-colors duration-300 hover:text-[#B59461] sm:text-[21px]"
        >
          {product.name}
        </Link>

        {/* DESCRIPTION */}
        <p className="mt-2 line-clamp-2 min-h-[38px] text-[11px] leading-[1.8] text-[#94867D]">
          {product.description}
        </p>

        {/* DIVIDER */}
        <div className="my-4 h-px w-full bg-[#EDE5DD]" />

        {/* PRICE */}
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="mb-1 block text-[9px] font-medium uppercase tracking-[1.8px] text-[#A18C7B]">
              Price
            </span>

            <span className="font-serif text-[22px] font-medium text-[#4E1E3A]">
              ${Number(product.price).toLocaleString()}
            </span>
          </div>

          <Link
            to={`/product/${product.id}`}
            aria-label={`View ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCCDBD] text-[#4E1E3A] transition-all duration-300 hover:border-[#B59461] hover:bg-[#B59461] hover:text-white"
          >
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
