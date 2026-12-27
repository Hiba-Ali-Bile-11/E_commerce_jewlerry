
import { Search, X, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function SearchBar({ onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    const searchValue = query.trim();

    if (!searchValue) return;

    navigate(`/shop?search=${encodeURIComponent(searchValue)}`);
    onClose?.();
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      onSubmit={submit}
      className="mx-auto w-full max-w-4xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[3px] text-[#B59461]">
            ELORIA COLLECTION
          </span>

          <h3 className="font-serif text-xl text-[#3A152B] sm:text-2xl">
            Find something <i className="font-light text-[#B59461]">beautiful.</i>
          </h3>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DED2C5] text-[#4E1E3A] transition-all duration-300 hover:border-[#B59461] hover:bg-[#3A152B] hover:text-white"
          >
            <X size={17} />
          </button>
        )}
      </div>

      <div className="group flex w-full items-center border border-[#DCCDBD] bg-white transition-all duration-300 focus-within:border-[#B59461] focus-within:shadow-[0_5px_25px_rgba(58,21,43,0.08)]">

        {/* SEARCH ICON */}
        <div className="flex h-[58px] items-center pl-5 text-[#B59461] sm:pl-7">
          <Search size={20} strokeWidth={1.5} />
        </div>

        {/* INPUT */}
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search jewelry"
          placeholder="What are you looking for?"
          className="h-[58px] min-w-0 flex-1 bg-transparent px-4 font-serif text-[15px] text-[#3A152B] outline-none placeholder:font-sans placeholder:text-[12px] placeholder:tracking-wide placeholder:text-[#A99B90] sm:text-base"
        />

        {/* CLEAR BUTTON */}
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#9A8A80] transition-colors hover:bg-[#F5EFE8] hover:text-[#4E1E3A]"
          >
            <X size={15} />
          </button>
        )}

        {/* SEARCH BUTTON */}
        <button
          type="submit"
          disabled={!query.trim()}
          className="mr-2 flex h-[42px] shrink-0 items-center justify-center gap-2 bg-[#3A152B] px-4 text-white transition-all duration-300 hover:bg-[#B59461] hover:text-[#3A152B] disabled:cursor-not-allowed disabled:opacity-40 sm:mr-2 sm:px-6"
        >
          <span className="hidden text-[10px] font-semibold uppercase tracking-[2px] sm:inline">
            Search
          </span>
          <ArrowRight size={17} />
        </button>
      </div>

      <p className="mt-3 text-[10px] tracking-wide text-[#95867C]">
        Explore necklaces, rings, earrings, bracelets and more.
      </p>
    </motion.form>
  );
}
