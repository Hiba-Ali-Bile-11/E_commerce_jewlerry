
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { categoryImages } from "../images/products";

export default function CategoryCard({ name, index = 0 }) {
  const image = categoryImages[name];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: "easeOut",
      }}
      className="h-full"
    >
      <Link
        to={`/shop?category=${encodeURIComponent(name)}`}
        className="group relative block h-full overflow-hidden border border-[#E7DDD2] bg-[#EAE0D6] shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#B59461] hover:shadow-[0_20px_45px_rgba(58,21,43,0.16)]"
      >
        {/* CATEGORY IMAGE */}
        <div className="relative aspect-[3/4] overflow-hidden sm:aspect-[4/5]">
          {image ? (
            <img
              src={image}
              alt={`${name} collection`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.style.visibility = "hidden";
              }}
              className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[#EAE0D6]">
              <Sparkles
                size={35}
                strokeWidth={1}
                className="text-[#B59461]"
              />
            </div>
          )}

          {/* DARK IMAGE OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#24101F]/85 via-[#3A152B]/10 to-transparent opacity-70 transition-all duration-700 group-hover:opacity-95" />

          {/* GOLD BORDER EFFECT */}
          <div className="pointer-events-none absolute inset-3 border border-white/0 transition-all duration-700 group-hover:border-[#D9BE91]/70 sm:inset-4" />

          {/* CATEGORY NUMBER */}
          <div className="absolute left-6 top-6 flex items-center gap-2">
            <span className="text-[10px] font-medium tracking-[2px] text-white/80">
              0{index + 1}
            </span>
            <span className="h-px w-6 bg-[#D9BE91]" />
            <span className="text-[8px] font-medium uppercase tracking-[2px] text-white/70">
              ELORIA COLLECTION
            </span>
          </div>

          {/* CATEGORY CONTENT */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <div className="flex items-end justify-between gap-3">
              <div>
                <span className="mb-2 block text-[9px] font-medium uppercase tracking-[2.5px] text-[#D9BE91]">
                  DISCOVER THE COLLECTION
                </span>

                <h3 className="font-serif text-[25px] font-normal leading-tight text-white transition-all duration-500 group-hover:translate-x-1 sm:text-[30px] lg:text-[34px]">
                  {name}
                </h3>

                <div className="mt-3 h-px w-8 bg-[#D9BE91] transition-all duration-700 group-hover:w-full" />
              </div>

              {/* ARROW BUTTON */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-500 group-hover:border-[#B59461] group-hover:bg-[#B59461] group-hover:text-[#3A152B] group-hover:rotate-45">
                <ArrowUpRight size={20} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
