
// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import {
//   Activity,
//   ArrowUpRight,
//   ArrowLeft,
//   Box,
//   ChartNoAxesColumn,
//   ChevronRight,
//   FolderHeart,
//   Gem,
//   LayoutDashboard,
//   LogOut,
//   Menu,
//   Package,
//   ShoppingBag,
//   Users,
//   X,
//   Heart,
//   Sparkles,
//   TrendingUp,
//   Crown,
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { products, categories } from '../data/products';
// import { useCart } from '../context/CartContext';
// import { useWishlist } from '../context/WishlistContext';

// const fadeUp = {
//   hidden: { opacity: 0, y: 22 },
//   visible: { opacity: 1, y: 0 },
// };

// export default function DashboardLayout() {
//   const [side, setSide] = useState(false);
//   const nav = useNavigate();
//   const { count } = useCart();
//   const { wishlist } = useWishlist();

//   const logout = () => {
//     localStorage.removeItem('eloria-login');
//     nav('/');
//   };

//   const stats = [
//     {
//       label: 'Total Products',
//       value: products.length,
//       note: 'Pieces in collection',
//       icon: Package,
//       color: 'bg-[#4E1E3A]',
//     },
//     {
//       label: 'Categories',
//       value: categories.length,
//       note: 'Curated collections',
//       icon: Box,
//       color: 'bg-[#A17B4C]',
//     },
//     {
//


//     {
//       label: 'Wishlist',
//       value: wishlist.length,
//       note: 'Saved pieces',
//       icon: Heart,
//       color: 'bg-[#B59461]',
//     },
//   ];

//   return (
//     <main className="min-h-screen bg-[#F5EFE8] text-[#30232B] lg:flex">

//       {/* MOBILE OVERLAY */}
//       <AnimatePresence>
//         {side && (
//           <motion.button
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setSide(false)}
//             className="fixed inset-0 z-40 bg-[#160B13]/60 backdrop-blur-sm lg:hidden"
//             aria-label="Close sidebar"
//           />
//         )}
//       </AnimatePresence>

//       {/* SIDEBAR */}
//       <aside
//         className={`fixed inset-y-0 left-0 z-50 flex w-[275px] flex-col bg-[#3A152B] px-6 py-8 text-white shadow-2xl transition-transform duration-500 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
//           side ? 'translate-x-0' : '-translate-x-full'
//         }`}
//       >
//         <Link to="/" className="mb-14 flex items-center gap-3">
//           <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B59461]/50 text-[#D9BE91]">
//             <Gem size={25} strokeWidth={1.4} />
//           </div>
//           <div>
//             <h2 className="font-serif text-2xl tracking-[0.17em]">ELORIA</h2>
//             <p className="mt-1 text-[9px] tracking-[0.42em] text-[#D9BE91]">
//               ATELIER
//             </p>
//           </div>
//         </Link>

//         <div className="mb-4 flex items-center justify-between">
//           <span className="text-[10px] font-semibold tracking-[0.25em] text-[#C4A98C]">
//             WORKSPACE
//           </span>
//           <Sparkles size={15} className="text-[#B59461]" />
//         </div>

//         <nav className="flex flex-col gap-2">
//           <div className="flex items-center gap-3 rounded-xl border border-[#B59461]/20 bg-white/10 px-4 py-3.5 text-sm font-medium text-[#E8D3B3]">
//             <LayoutDashboard size={19} />
//             Overview
//             <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#D9BE91]" />
//           </div>

//           <Link
//             to="/shop"
//             onClick={() => setSide(false)}
//             className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-white/65 transition hover:bg-white/10 hover:text-[#E8D3B3]"
//           >
//             <Package size={19} />
//             Products
//             <span className="ml-auto text-xs text-[#D9BE91]">{products.length}</span>
//           </Link>

//           <Link
//             to="/shop"
//             onClick={() => setSide(false)}
//             className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-white/65 transition hover:bg-white/10 hover:text-[#E8D3B3]"
//           >
//             <Box size={19} />
//             Categories
//             <span className="ml-auto text-xs text-[#D9BE91]">{categories.length}</span>
//           </Link>

//           <button
//             onClick={() => alert('Order management requires a connected store backend.')}
//             className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm text-white/65 transition hover:bg-white/10 hover:text-[#E8D3B3]"
//           >
//             <ShoppingBag size={19} />
//             Orders
//           </button>

//           <button
//             onClick={() => alert('Customer records require a connected store backend.')}
//             className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm text-white/65 transition hover:bg-white/10 hover:text-[#E8D3B3]"
//           >
//             <Users size={19} />
//             Customers
//           </button>

//           <Link
//             to="/wishlist"
//             onClick={() => setSide(false)}
//             className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-white/65 transition hover:bg-white/10 hover:text-[#E8D3B3]"
//           >
//             <FolderHeart size={19} />
//             Wishlist
//             <span className="ml-auto text-xs text-[#D9BE91]">{wishlist.length}</span>
//           </Link>
//         </nav>

//         <div className="mt-auto border-t border-white/10 pt-6">
//           <Link
//             to="/"
//             className="mb-3 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 transition hover:bg-white/10 hover:text-white"
//           >
//             <ArrowLeft size={17} />
//             Back to website
//           </Link>

//           <button
//             onClick={logout}
//             className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#D9BE91] transition hover:bg-white/10"
//           >
//             <LogOut size={17} />
//             Sign out
//           </button>

//           <div className="mt-7 flex items-center gap-2 text-[9px] tracking-[0.2em] text-white/30">
//             <Gem size={13} />
//             ELORIA LUXURY ATELIER
//           </div>
//         </div>
//       </aside>

//       {/* MAIN CONTENT */}
//       <section className="min-w-0 flex-1">

//         {/* TOPBAR */}
//         <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E8DDD2] bg-[#F5EFE8]/95 px-5 backdrop-blur-xl sm:px-8 lg:px-12">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => setSide(!side)}
//               className="rounded-xl border border-[#E5D9CD] p-2.5 text-[#4E1E3A] lg:hidden"
//               aria-label="Toggle navigation"
//             >
//               {side ? <X size={21} /> : <Menu size={21} />}
//             </button>

//             <div>
//               <p className="text-[9px] font-semibold tracking-[0.3em] text-[#A17B4C]">
//                 ELORIA / ADMIN
//               </p>
//               <h2 className="mt-1 font-serif text-xl text-[#3A152B] sm:text-2xl">
//                 Dashboard
//               </h2>
//             </div>
//           </div>

//           <div className="flex items-center gap-3 sm:gap-5">
//             <div className="hidden text-right sm:block">
//               <p className="text-sm font-semibold text-[#3A152B]">ELORIA Admin</p>
//               <p className="mt-0.5 text-[10px] tracking-wider text-[#A17B4C]">
//                 STORE ADMINISTRATOR
//               </p>
//             </div>
//             <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B59461]/60 bg-[#4E1E3A] font-serif text-lg text-[#E8D3B3] shadow-md">
//               H
//             </div>
//           </div>
//         </header>

//         <div className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:px-12 lg:py-11">

//           {/* WELCOME HERO */}
//           <motion.section
//             variants={fadeUp}
//             initial="hidden"
//             animate="visible"
//             transition={{ duration: 0.65 }}
//             className="relative mb-9 overflow-hidden rounded-[25px] bg-[#4E1E3A] px-7 py-9 text-white shadow-xl sm:px-11 sm:py-12"
//           >
//             <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border border-[#D9BE91]/15" />
//             <div className="pointer-events-none absolute -right-5 -top-16 h-64 w-64 rounded-full border border-[#D9BE91]/20" />
//             <div className="pointer-events-none absolute -bottom-36 right-44 h-72 w-72 rounded-full bg-[#B59461]/10 blur-3xl" />

//             <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
//               <div>
//                 <div className="mb-5 flex items-center gap-2 text-[10px] font-medium tracking-[0.28em] text-[#D9BE91]">
//                   <Sparkles size={15} />
//                   {new Intl.DateTimeFormat('en', {
//                     weekday: 'long',
//                     year: 'numeric',
//                     month: 'long',
//                     day: 'numeric',
//                   }).format(new Date()).toUpperCase()}
//                 </div>

//                 <h1 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
//                   Welcome back,
//                   <br />
//                   <i className="font-normal text-[#D9BE91]">HASH.</i>
//                 </h1>

//                 <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
//                   Your luxury collection, beautifully organized.
//                 </p>
//               </div>

//               <div className="flex w-fit items-center gap-3 rounded-xl border border-[#D9BE91]/25 bg-white/5 px-5 py-3 backdrop-blur-md">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9BE91]/15 text-[#D9BE91]">
//                   <Crown size={20} />
//                 </div>
//                 <div>
//                   <p className="text-xs font-semibold">Atelier Overview</p>
//                   <p className="mt-1 text-[10px] text-white/50">Your private workspace</p>
//                 </div>
//               </div>
//             </div>
//           </motion.section>

//           {/* STATISTICS */}
//           <motion.section
//             initial="hidden"
//             animate="visible"
//             variants={{
//               hidden: {},
//               visible: { transition: { staggerChildren: 0.1 } },
//             }}
//             className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
//           >
//             {stats.map((stat, index) => {
//               const Icon = stat.icon;

//               return (
//                 <motion.div
//                   key={stat.label}
//                   variants={fadeUp}
//                   transition={{ duration: 0.5 }}
//                   whileHover={{ y: -5 }}
//                   className="group rounded-2xl border border-[#E9DED3] bg-white p-6 shadow-[0_5px_25px_rgba(58,21,43,0.035)] transition-shadow hover:shadow-[0_15px_35px_rgba(58,21,43,0.09)]"
//                 >
//                   <div className="mb-6 flex items-center justify-between">
//                     <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color} text-white shadow-lg`}>
//                       <Icon size={21} strokeWidth={1.7} />
//                     </div>
//                     <ArrowUpRight size={19} className="text-[#C6B5A6] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#A17B4C]" />
//                   </div>

//                   <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9B8A7D]">
//                     {stat.label.toUpperCase()}
//                   </p>
//                   <h3 className="mt-2 font-serif text-4xl text-[#3A152B]">
//                     {stat.value}
//                   </h3>
//                   <p className="mt-2 text-xs text-[#A99B90]">{stat.note}</p>
//                 </motion.div>
//               );
//             })}
//           </motion.section>

//           {/* LOWER CONTENT */}
//           <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">

//             {/* RECENT PRODUCTS */}
//             <motion.section
//               initial="hidden"
//               animate="visible"
//               variants={fadeUp}
//               transition={{ duration: 0.6, delay: 0.25 }}
//               className="overflow-hidden rounded-2xl border border-[#E9DED3] bg-white shadow-sm"
//             >
//               <div className="flex items-center justify-between border-b border-[#F0E8E0] px-6 py-6 sm:px-8">
//                 <div>
//                   <p className="text-[9px] font-semibold tracking-[0.25em] text-[#A17B4C]">
//                     THE COLLECTION
//                   </p>
//                   <h2 className="mt-2 font-serif text-2xl text-[#3A152B]">
//                     Recent pieces
//                   </h2>
//                 </div>

//                 <Link
//                   to="/shop"
//                   className="flex items-center gap-1 text-xs font-semibold text-[#805A6D] transition hover:text-[#B59461]"
//                 >
//                   View all <ChevronRight size={16} />
//                 </Link>
//               </div>

//               <div className="divide-y divide-[#F3ECE5] px-6 sm:px-8">
//                 {products.slice(-5).reverse().map((p, index) => (
//                   <motion.div
//                     key={p.id}
//                     initial={{ opacity: 0, x: -12 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.3 + index * 0.08 }}
//                     className="flex items-center gap-4 py-4"
//                   >
//                     <div className="h-[62px] w-[62px] shrink-0 overflow-hidden rounded-xl bg-[#F5EFE8]">
//                       <img
//                         src={p.images?.[0]}
//                         alt={p.name}
//                         className="h-full w-full object-cover transition duration-500 hover:scale-110"
//                       />
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <h3 className="truncate text-sm font-semibold text-[#3A152B]">
//                         {p.name}
//                       </h3>
//                       <p className="mt-1 truncate text-xs text-[#A49385]">
//                         {p.category} · {p.quality}
//                       </p>
//                     </div>

//                     <div className="text-right">
//                       <p className="text-sm font-semibold text-[#4E1E3A]">
//                         ${p.price.toLocaleString()}
//                       </p>
//                       <span className="mt-1 inline-flex items-center gap-1 text-[9px] text-[#8B9A75]">
//                         <span className="h-1.5 w-1.5 rounded-full bg-[#8B9A75]" />
//                         Listed
//                       </span>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.section>

//             {/* RIGHT COLUMN */}
//             <div className="flex flex-col gap-6">

//               {/* CATEGORIES */}
//               <motion.section
//                 initial="hidden"
//                 animate="visible"
//                 variants={fadeUp}
//                 transition={{ duration: 0.6, delay: 0.35 }}
//                 className="rounded-2xl border border-[#E9DED3] bg-white p-6 shadow-sm sm:p-8"
//               >
//                 <div className="mb-7">
//                   <p className="text-[9px] font-semibold tracking-[0.25em] text-[#A17B4C]">
//                     CURATED FOR YOU
//                   </p>
//                   <h2 className="mt-2 font-serif text-2xl text-[#3A152B]">
//                     Category overview
//                   </h2>
//                 </div>

//                 <div className="space-y-6">
//                   {categories.map((c, i) => {
//                     const total = products.filter(p => p.category === c).length;
//                     const max = Math.max(products.length, 1);
//                     const width = `${(total / max) * 100}%`;

//                     return (
//                       <div key={c}>
//                         <div className="mb-2 flex items-center justify-between gap-3">
//                           <span className="text-sm font-medium text-[#604653]">{c}</span>
//                           <span className="text-xs font-semibold text-[#A17B4C]">{total}</span>
//                         </div>

//                         <div className="h-1.5 overflow-hidden rounded-full bg-[#F1EAE3]">
//                           <motion.div
//                             initial={{ width: 0 }}
//                             animate={{ width }}
//                             transition={{ duration: 0.9, delay: 0.4 + i * 0.1 }}
//                             className="h-full rounded-full bg-gradient-to-r from-[#4E1E3A] to-[#B59461]"
//                           />
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </motion.section>

//               {/* STORE ACTIVITY */}
//               <motion.section
//                 initial="hidden"
//                 animate="visible"
//                 variants={fadeUp}
//                 transition={{ duration: 0.6, delay: 0.45 }}
//                 className="relative overflow-hidden rounded-2xl bg-[#3A152B] p-7 text-white"
//               >
//                 <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-[#D9BE91]/20" />
//                 <div className="relative">
//                   <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#D9BE91]/15 text-[#D9BE91]">
//                     <Activity size={21} />
//                   </div>

//                   <p className="text-[9px] font-semibold tracking-[0.25em] text-[#D9BE91]">
//                     STORE ACTIVITY
//                   </p>

//                   <h3 className="mt-2 font-serif text-2xl">
//                     Your atelier is ready.
//                   </h3>

//                   <p className="mt-3 text-xs leading-6 text-white/55">
//                     Your product collection and saved selections are available in this browser.
//                   </p>

//                   <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
//                     <span className="text-xs text-white/60">Collection status</span>
//                     <span className="flex items-center gap-2 text-xs text-[#D9BE91]">
//                       <span className="h-1.5 w-1.5 rounded-full bg-[#D9BE91]" />
//                       Available
//                     </span>
//                   </div>
//                 </div>
//               </motion.section>
//             </div>
//           </div>

//           {/* FOOTER */}
//           <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E6D9CE] py-6 text-[10px] tracking-wider text-[#A49385] sm:flex-row">
//             <span>© {new Date().getFullYear()} ELORIA ATELIER</span>
//             <span className="flex items-center gap-2">
//               <Gem size={13} className="text-[#B59461]" />
//               ELEGANCE IN EVERY DETAIL
//             </span>
//           </footer>
//         </div>
//       </section>
//     </main>
//   );
// }




import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Activity,
  ArrowUpRight,
  ArrowLeft,
  Box,
  ChevronRight,
  FolderHeart,
  Gem,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  ShoppingBag,
  Users,
  X,
  Heart,
  Sparkles,
  Crown,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import { products, categories } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export default function DashboardLayout() {
  const [side, setSide] = useState(false);

  const nav = useNavigate();

  const { count } = useCart();
  const { wishlist } = useWishlist();

  const categoryNames = categories.map((category) =>
    typeof category === "string" ? category : category.name
  );

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("eloria-login");
    setSide(false);
    nav("/");
  };

  const closeSidebar = () => {
    setSide(false);
  };

  // STATISTICS
  const stats = [
    {
      label: "Total Products",
      value: products.length,
      note: "Pieces in collection",
      icon: Package,
      color: "bg-[#4E1E3A]",
    },
    {
      label: "Categories",
      value: categoryNames.length,
      note: "Curated collections",
      icon: Box,
      color: "bg-[#A17B4C]",
    },
  
    
  ];

  return (
    <main className="min-h-screen bg-[#F5EFE8] text-[#30232B] lg:flex">

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {side && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="fixed inset-0 z-40 bg-[#160B13]/60 backdrop-blur-sm lg:hidden"
            aria-label="Close sidebar"
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[275px] flex-col overflow-y-auto bg-[#3A152B] px-6 py-8 text-white shadow-2xl transition-transform duration-500 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          side ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeSidebar}
          className="mb-14 flex shrink-0 items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B59461]/50 text-[#D9BE91]">
            <Gem size={25} strokeWidth={1.4} />
          </div>

          <div>
            <h2 className="font-serif text-2xl tracking-[0.17em]">
              ELORIA
            </h2>

            <p className="mt-1 text-[9px] tracking-[0.42em] text-[#D9BE91]">
              ATELIER
            </p>
          </div>
        </Link>

        {/* WORKSPACE */}
        <div className="mb-4 flex shrink-0 items-center justify-between">
          <span className="text-[10px] font-semibold tracking-[0.25em] text-[#C4A98C]">
            WORKSPACE
          </span>

          <Sparkles size={15} className="text-[#B59461]" />
        </div>

        {/* NAVIGATION */}
        <nav className="flex shrink-0 flex-col gap-2">

          <div className="flex items-center gap-3 rounded-xl border border-[#B59461]/20 bg-white/10 px-4 py-3.5 text-sm font-medium text-[#E8D3B3]">
            <LayoutDashboard size={19} />
            Overview

            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#D9BE91]" />
          </div>

          <Link
            to="/shop"
            onClick={closeSidebar}
            className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-white/65 transition hover:bg-white/10 hover:text-[#E8D3B3]"
          >
            <Package size={19} />
            Products

            <span className="ml-auto text-xs text-[#D9BE91]">
              {products.length}
            </span>
          </Link>

          <Link
            to="/shop"
            onClick={closeSidebar}
            className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-white/65 transition hover:bg-white/10 hover:text-[#E8D3B3]"
          >
            <Box size={19} />
            Categories

            <span className="ml-auto text-xs text-[#D9BE91]">
              {categoryNames.length}
            </span>
          </Link>

          <button
            type="button"
            onClick={() =>
              alert("Order management requires a connected store backend.")
            }
            className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm text-white/65 transition hover:bg-white/10 hover:text-[#E8D3B3]"
          >
            <ShoppingBag size={19} />
            Orders
          </button>

          <button
            type="button"
            onClick={() =>
              alert("Customer records require a connected store backend.")
            }
            className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm text-white/65 transition hover:bg-white/10 hover:text-[#E8D3B3]"
          >
            <Users size={19} />
            Customers
          </button>

          
        </nav>

        {/* SIDEBAR FOOTER */}
        <div className="mt-auto shrink-0 border-t border-white/10 pt-6">

          <Link
            to="/"
            onClick={closeSidebar}
            className="mb-3 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to website
          </Link>

          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm text-[#D9BE91] transition hover:bg-white/15 hover:text-white"
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>

          <div className="mt-5 flex items-center gap-2 text-[9px] tracking-[0.2em] text-white/30">
            <Gem size={13} />
            ELORIA LUXURY ATELIER
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <section className="min-w-0 flex-1">

        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E8DDD2] bg-[#F5EFE8]/95 px-5 backdrop-blur-xl sm:px-8 lg:px-12">

          <div className="flex items-center gap-4">

            <button
              type="button"
              onClick={() => setSide(!side)}
              className="rounded-xl border border-[#E5D9CD] p-2.5 text-[#4E1E3A] lg:hidden"
              aria-label="Toggle navigation"
            >
              {side ? <X size={21} /> : <Menu size={21} />}
            </button>

            <div>
              <p className="text-[9px] font-semibold tracking-[0.3em] text-[#A17B4C]">
                ELORIA / ADMIN
              </p>

              <h2 className="mt-1 font-serif text-xl text-[#3A152B] sm:text-2xl">
                Dashboard
              </h2>
            </div>

          </div>

          <div className="flex items-center gap-3 sm:gap-5">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-[#3A152B]">
                ELORIA Admin
              </p>

              <p className="mt-0.5 text-[10px] tracking-wider text-[#A17B4C]">
                STORE ADMINISTRATOR
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B59461]/60 bg-[#4E1E3A] font-serif text-lg text-[#E8D3B3] shadow-md">
              H
            </div>

          </div>
        </header>

        {/* DASHBOARD BODY */}
        <div className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:px-12 lg:py-11">

          {/* WELCOME HERO */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.65 }}
            className="relative mb-9 overflow-hidden rounded-[25px] bg-[#4E1E3A] px-7 py-9 text-white shadow-xl sm:px-11 sm:py-12"
          >

            <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border border-[#D9BE91]/15" />

            <div className="pointer-events-none absolute -right-5 -top-16 h-64 w-64 rounded-full border border-[#D9BE91]/20" />

            <div className="pointer-events-none absolute -bottom-36 right-44 h-72 w-72 rounded-full bg-[#B59461]/10 blur-3xl" />

            <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">

              <div>

                <div className="mb-5 flex items-center gap-2 text-[10px] font-medium tracking-[0.28em] text-[#D9BE91]">
                  <Sparkles size={15} />

                  {new Intl.DateTimeFormat("en", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                    .format(new Date())
                    .toUpperCase()}
                </div>

                <h1 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                  Welcome back,
                  <br />

                  <i className="font-normal text-[#D9BE91]">
                    HASH.
                  </i>
                </h1>

                <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
                  Your luxury collection, beautifully organized.
                </p>

              </div>

              <div className="flex w-fit items-center gap-3 rounded-xl border border-[#D9BE91]/25 bg-white/5 px-5 py-3 backdrop-blur-md">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9BE91]/15 text-[#D9BE91]">
                  <Crown size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold">
                    Atelier Overview
                  </p>

                  <p className="mt-1 text-[10px] text-white/50">
                    Your private workspace
                  </p>
                </div>

              </div>
            </div>
          </motion.section>

          {/* STATISTICS */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[#E9DED3] bg-white p-6 shadow-[0_5px_25px_rgba(58,21,43,0.035)] transition-shadow hover:shadow-[0_15px_35px_rgba(58,21,43,0.09)]"
                >

                  <div className="mb-6 flex items-center justify-between">

                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color} text-white shadow-lg`}>
                      <Icon size={21} strokeWidth={1.7} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-[#C6B5A6] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#A17B4C]"
                    />

                  </div>

                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9B8A7D]">
                    {stat.label.toUpperCase()}
                  </p>

                  <h3 className="mt-2 font-serif text-4xl text-[#3A152B]">
                    {stat.value}
                  </h3>

                  <p className="mt-2 text-xs text-[#A99B90]">
                    {stat.note}
                  </p>

                </motion.div>
              );
            })}

          </motion.section>

          {/* LOWER CONTENT */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">

            {/* RECENT PRODUCTS */}
            <motion.section
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="overflow-hidden rounded-2xl border border-[#E9DED3] bg-white shadow-sm"
            >

              <div className="flex items-center justify-between border-b border-[#F0E8E0] px-6 py-6 sm:px-8">

                <div>
                  <p className="text-[9px] font-semibold tracking-[0.25em] text-[#A17B4C]">
                    THE COLLECTION
                  </p>

                  <h2 className="mt-2 font-serif text-2xl text-[#3A152B]">
                    Recent pieces
                  </h2>
                </div>

                <Link
                  to="/shop"
                  className="flex items-center gap-1 text-xs font-semibold text-[#805A6D] transition hover:text-[#B59461]"
                >
                  View all
                  <ChevronRight size={16} />
                </Link>

              </div>

              <div className="divide-y divide-[#F3ECE5] px-6 sm:px-8">

                {products.slice(-5).reverse().map((p, index) => (

                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.08 }}
                    className="flex items-center gap-4 py-4"
                  >

                    <div className="h-[62px] w-[62px] shrink-0 overflow-hidden rounded-xl bg-[#F5EFE8]">

                      <img
                        src={p.images?.[0] || "/placeholder.png"}
                        alt={p.name || "Product"}
                        className="h-full w-full object-cover transition duration-500 hover:scale-110"
                      />

                    </div>

                    <div className="min-w-0 flex-1">

                      <h3 className="truncate text-sm font-semibold text-[#3A152B]">
                        {p.name}
                      </h3>

                      <p className="mt-1 truncate text-xs text-[#A49385]">
                        {p.category}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="text-sm font-semibold text-[#4E1E3A]">
                        ${Number(p.price || 0).toLocaleString()}
                      </p>

                      <span className="mt-1 inline-flex items-center gap-1 text-[9px] text-[#8B9A75]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8B9A75]" />
                        Listed
                      </span>

                    </div>

                  </motion.div>

                ))}

                {products.length === 0 && (
                  <p className="py-10 text-center text-sm text-gray-400">
                    No products available yet.
                  </p>
                )}

              </div>
            </motion.section>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-6">

              {/* CATEGORIES */}
              <motion.section
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="rounded-2xl border border-[#E9DED3] bg-white p-6 shadow-sm sm:p-8"
              >

                <div className="mb-7">

                  <p className="text-[9px] font-semibold tracking-[0.25em] text-[#A17B4C]">
                    CURATED FOR YOU
                  </p>

                  <h2 className="mt-2 font-serif text-2xl text-[#3A152B]">
                    Category overview
                  </h2>

                </div>

                <div className="space-y-6">

                  {categoryNames.map((category, index) => {

                    const total = products.filter(
                      (product) => product.category === category
                    ).length;

                    const width =
                      products.length > 0
                        ? `${(total / products.length) * 100}%`
                        : "0%";

                    return (
                      <div key={category}>

                        <div className="mb-2 flex items-center justify-between gap-3">

                          <span className="text-sm font-medium text-[#604653]">
                            {category}
                          </span>

                          <span className="text-xs font-semibold text-[#A17B4C]">
                            {total}
                          </span>

                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-[#F1EAE3]">

                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width }}
                            transition={{
                              duration: 0.9,
                              delay: 0.4 + index * 0.1,
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-[#4E1E3A] to-[#B59461]"
                          />

                        </div>

                      </div>
                    );
                  })}

                </div>
              </motion.section>

              {/* STORE ACTIVITY */}
              <motion.section
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="relative overflow-hidden rounded-2xl bg-[#3A152B] p-7 text-white"
              >

                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-[#D9BE91]/20" />

                <div className="relative">

                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#D9BE91]/15 text-[#D9BE91]">
                    <Activity size={21} />
                  </div>

                  <p className="text-[9px] font-semibold tracking-[0.25em] text-[#D9BE91]">
                    STORE ACTIVITY
                  </p>

                  <h3 className="mt-2 font-serif text-2xl">
                    Your atelier is ready.
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-white/55">
                    Your product collection and saved selections are available in this browser.
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">

                    <span className="text-xs text-white/60">
                      Collection status
                    </span>

                    <span className="flex items-center gap-2 text-xs text-[#D9BE91]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D9BE91]" />
                      Available
                    </span>

                  </div>

                </div>
              </motion.section>

            </div>
          </div>

          {/* FOOTER */}
          <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E6D9CE] py-6 text-[10px] tracking-wider text-[#A49385] sm:flex-row">

            <span>
              © {new Date().getFullYear()} ELORIA ATELIER
            </span>

            <span className="flex items-center gap-2">
              <Gem size={13} className="text-[#B59461]" />
              ELEGANCE IN EVERY DETAIL
            </span>

          </footer>

        </div>
      </section>
    </main>
  );
}
