
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
  Gem,
  ChevronDown,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import SearchBar from "./SearchBar";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const { count } = useCart();
  const { wishlist } = useWishlist();

  const categories = [
    { name: "All Jewelry", path: "/shop" },
    { name: "Necklaces", path: "/shop/necklaces" },
    { name: "Earrings", path: "/shop/earrings" },
    { name: "Bracelets", path: "/shop/bracelets" },
    { name: "Rings", path: "/shop/rings" },
    { name: "Watches", path: "/shop/watches" },
    { name: "Jewelry Sets", path: "/shop/jewelry-sets" },
  ];

  const navClass = ({ isActive }) =>
    `relative text-[13px] font-semibold tracking-[1.5px] uppercase transition-all duration-300
    after:absolute after:-bottom-2 after:left-0 after:h-[1px] after:bg-[#B59461]
    after:transition-all after:duration-300
    ${
      isActive
        ? "text-[#B59461] after:w-full"
        : "text-white after:w-0 hover:text-[#B59461] hover:after:w-full"
    }`;

  const closeMenu = () => {
    setOpen(false);
    setShopOpen(false);
  };

  const accountPath = () =>
    localStorage.getItem("eloria-login") ? "/account" : "/login";

  return (
    <header className="sticky top-0 z-50 w-full bg-[#3A152B] text-white shadow-[0_5px_25px_rgba(30,10,23,0.15)]">

      {/* MAIN HEADER */}
      <div className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-[96px] lg:px-14 xl:px-20">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B59461]/60 transition-all duration-500 group-hover:rotate-12 group-hover:border-[#B59461]">
            <Gem
              size={21}
              strokeWidth={1.4}
              className="text-[#B59461] transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div className="flex flex-col">
            <span className="font-serif text-[27px] font-medium tracking-[5px] leading-none text-white sm:text-[30px]">
              ELORIA
            </span>
            <span className="mt-1.5 text-[8px] tracking-[4px] text-[#B59461]">
              FINE JEWELRY
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-9 lg:flex xl:gap-12">

          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          {/* SHOP DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <button
              onClick={() => setShopOpen(!shopOpen)}
              aria-expanded={shopOpen}
              className={`flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[1.5px] transition-colors duration-300 ${
                shopOpen
                  ? "text-[#B59461]"
                  : "text-white hover:text-[#B59461]"
              }`}
            >
              Shop

              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${
                  shopOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* DESKTOP DROPDOWN */}
            <div
              className={`absolute left-1/2 top-full w-[245px] -translate-x-1/2 pt-7 transition-all duration-300 ${
                shopOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-3 opacity-0"
              }`}
            >
              <div className="border-t-2 border-[#B59461] bg-[#F5EFE8] py-4 shadow-[0_15px_40px_rgba(0,0,0,0.2)]">

                <div className="px-6 pb-3">
                  <span className="text-[10px] font-semibold tracking-[3px] text-[#B59461]">
                    EXPLORE COLLECTIONS
                  </span>
                </div>

                {categories.map((category) => (
                  <Link
                    key={category.name}
                    to={category.path}
                    onClick={() => setShopOpen(false)}
                    className="group flex items-center justify-between px-6 py-3 !text-[#3A152B] text-[13px] tracking-wide transition-all duration-300 hover:bg-white hover:pl-8 hover:!text-[#B59461]"
                  >
                    <span className="!text-inherit">
                      {category.name}
                    </span>

                    <ArrowRight
                      size={14}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <NavLink to="/about" className={navClass}>
            About
          </NavLink>

          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>

        {/* HEADER ACTIONS */}
        <div className="flex items-center gap-4 sm:gap-5 lg:gap-6">

          {/* SEARCH */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
            className="transition-all duration-300 hover:-translate-y-0.5 hover:text-[#B59461]"
          >
            {searchOpen ? (
              <X size={21} strokeWidth={1.5} />
            ) : (
              <Search size={21} strokeWidth={1.5} />
            )}
          </button>

          {/* WISHLIST */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative transition-all duration-300 hover:-translate-y-0.5 hover:text-[#B59461]"
          >
            <Heart size={21} strokeWidth={1.5} />

            {wishlist?.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#B59461] px-1 text-[9px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* ACCOUNT */}
          <Link
            to={accountPath()}
            aria-label="Account"
            className="hidden transition-all duration-300 hover:-translate-y-0.5 hover:text-[#B59461] sm:block"
          >
            <UserRound size={21} strokeWidth={1.5} />
          </Link>

          {/* SHOPPING BAG */}
          <Link
            to="/cart"
            aria-label="Shopping bag"
            className="relative transition-all duration-300 hover:-translate-y-0.5 hover:text-[#B59461]"
          >
            <ShoppingBag size={21} strokeWidth={1.5} />

            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#B59461] px-1 text-[9px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="ml-1 transition-all duration-300 hover:text-[#B59461] lg:hidden"
          >
            {open ? (
              <X size={25} strokeWidth={1.5} />
            ) : (
              <Menu size={25} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* SEARCH PANEL */}
      {searchOpen && (
        <div className="absolute left-0 top-full w-full border-t border-[#B59461]/20 bg-[#F5EFE8] px-5 py-6 shadow-xl sm:px-10">
          <div className="mx-auto max-w-3xl">
            <SearchBar />
          </div>
        </div>
      )}

      {/* MOBILE NAVIGATION */}
      <div
        className={`overflow-hidden border-t border-[#B59461]/20 bg-[#3A152B] transition-all duration-500 ease-in-out lg:hidden ${
          open ? "max-h-[650px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-8 pt-5 sm:px-10">

          <Link
            to="/"
            onClick={closeMenu}
            className="block border-b border-white/10 py-4 text-[13px] font-semibold uppercase tracking-[2px] text-white transition-colors hover:text-[#B59461]"
          >
            Home
          </Link>

          {/* MOBILE SHOP */}
          <div className="border-b border-white/10">
            <button
              onClick={() => setShopOpen(!shopOpen)}
              aria-expanded={shopOpen}
              className="flex w-full items-center justify-between py-4 text-[13px] font-semibold uppercase tracking-[2px] text-white transition-colors hover:text-[#B59461]"
            >
              Shop

              <ChevronDown
                size={17}
                className={`transition-transform duration-300 ${
                  shopOpen ? "rotate-180 text-[#B59461]" : ""
                }`}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                shopOpen
                  ? "max-h-[400px] pb-3 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              {categories.map((category) => (
                <Link
                  key={category.name}
                  to={category.path}
                  onClick={closeMenu}
                  className="block py-2.5 pl-4 text-[12px] tracking-wide text-white/70 transition-all duration-300 hover:pl-6 hover:text-[#B59461]"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/about"
            onClick={closeMenu}
            className="block border-b border-white/10 py-4 text-[13px] font-semibold uppercase tracking-[2px] text-white transition-colors hover:text-[#B59461]"
          >
            About
          </Link>

          <Link
            to="/contact"
            onClick={closeMenu}
            className="block border-b border-white/10 py-4 text-[13px] font-semibold uppercase tracking-[2px] text-white transition-colors hover:text-[#B59461]"
          >
            Contact
          </Link>

          <Link
            to={accountPath()}
            onClick={closeMenu}
            className="mt-5 flex items-center gap-3 py-2 text-[12px] font-semibold uppercase tracking-[2px] text-[#B59461]"
          >
            <UserRound size={17} />
            My Account
          </Link>

          <div className="mt-7 flex items-center gap-2 text-[#B59461]">
            <Sparkles size={15} />

            <span className="text-[9px] tracking-[3px]">
              TIMELESS BEAUTY. ALWAYS.
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
