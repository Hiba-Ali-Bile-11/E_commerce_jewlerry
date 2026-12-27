
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Truck,
  ShieldCheck,
  Gift,
  Sparkles,
  Gem,
  Check
} from 'lucide-react';

import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

const pageVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: 'easeOut',
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

export default function ProductDetails() {
  const { id } = useParams();

  const p = products.find((x) => String(x.id) === String(id));

  const [image, setImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const { add } = useCart();
  const { has, toggle } = useWishlist();

  if (!p) {
    return (
      <main className="min-h-[65vh] bg-[#F5EFE8] flex items-center justify-center px-6">
        <div className="text-center">
          <Gem size={45} className="mx-auto text-[#B59461] mb-6" />
          <h2 className="font-serif text-4xl text-[#3A152B]">
            Piece not found.
          </h2>
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 mt-8 bg-[#4E1E3A] text-white px-8 py-4 text-xs uppercase tracking-widest"
          >
            <ArrowLeft size={16} />
            Return to collection
          </Link>
        </div>
      </main>
    );
  }

  const isInStock = p.stock > 0;
  const maxQty = Math.max(1, p.stock || 1);
  const isSaved = has(p.id);

  const handleAddToBag = () => {
    if (!isInStock) return;

    add(p, qty);
    setAdded(true);

    setTimeout(() => setAdded(false), 2200);
  };

  const relatedProducts = products
    .filter((x) => x.category === p.category && x.id !== p.id)
    .slice(0, 4);

  return (
    <main className="bg-[#F5EFE8] min-h-screen text-[#3A152B]">

      {/* BREADCRUMB */}
      <div className="max-w-[1450px] mx-auto px-5 md:px-10 pt-8 pb-6">
        <Link
          to="/shop"
          className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#806D73] hover:text-[#B59461] transition-colors"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to collection
        </Link>
      </div>

      {/* PRODUCT DETAILS */}
      <motion.section
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className="max-w-[1450px] mx-auto px-5 md:px-10 pb-24"
      >
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">

          {/* PRODUCT GALLERY */}
          <motion.div variants={itemVariants} className="min-w-0">

            <div className="relative bg-[#EAE0D6] overflow-hidden group">
              <div className="absolute top-5 left-5 z-10 bg-[#4E1E3A] text-[#D9BE91] px-4 py-2 text-[10px] uppercase tracking-[0.22em] font-semibold">
                ELORIA EXCLUSIVE
              </div>

              <div className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-[#F5EFE8]/90 flex items-center justify-center text-[#B59461]">
                <Sparkles size={19} />
              </div>

              <AnimatePresence mode="wait">
                <motion.img
                  key={image}
                  src={p.images?.[image]}
                  alt={p.name}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="w-full aspect-[4/5] object-cover"
                />
              </AnimatePresence>

              <div className="absolute bottom-5 left-5 text-[#FFF9F2] text-[10px] uppercase tracking-[0.25em] bg-[#3A152B]/75 px-4 py-3">
                {String(image + 1).padStart(2, '0')} / {String(p.images.length).padStart(2, '0')}
              </div>
            </div>

            {/* THUMBNAILS */}
            <div className="grid grid-cols-4 gap-3 mt-4">
              {p.images.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  onClick={() => setImage(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`relative overflow-hidden bg-[#EAE0D6] border-2 transition-all duration-300 ${
                    image === i
                      ? 'border-[#B59461]'
                      : 'border-transparent hover:border-[#B59461]/50'
                  }`}
                >
                  <img
                    src={src}
                    alt={`${p.name} view ${i + 1}`}
                    className={`w-full aspect-square object-cover transition-transform duration-500 hover:scale-110 ${
                      image === i ? 'scale-105' : ''
                    }`}
                  />

                  {image === i && (
                    <div className="absolute inset-0 bg-[#4E1E3A]/10" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* PRODUCT INFORMATION */}
          <motion.div
            variants={itemVariants}
            className="lg:sticky lg:top-28 pt-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-9 h-px bg-[#B59461]" />
              <span className="text-[#B59461] text-xs uppercase tracking-[0.3em] font-bold">
                {p.category}
              </span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl leading-[1.05] text-[#3A152B]">
              {p.name}
            </h1>

            {/* RATING */}
            <div className="flex items-center gap-3 mt-6">
              <div className="flex items-center gap-1 text-[#B59461]">
                <Star size={16} fill="currentColor" />
                <span className="font-semibold text-sm">
                  {p.rating?.toFixed(1) ?? 'New'}
                </span>
              </div>

              <span className="w-1 h-1 rounded-full bg-[#B59461]" />

              <span className="text-sm text-[#806D73]">
                Thoughtfully selected
              </span>
            </div>

            {/* PRICE */}
            <div className="mt-9 pb-8 border-b border-[#D9BE91]/50">
              <span className="text-[#806D73] text-xs uppercase tracking-[0.2em]">
                Price
              </span>

              <div className="font-serif text-4xl text-[#4E1E3A] mt-2">
                ${p.price.toLocaleString()}
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="text-[#6D5961] text-base md:text-lg leading-8 mt-8">
              {p.description}
            </p>

            {/* DETAILS */}
            <div className="mt-9 bg-[#F0E8DF] border border-[#E2D6CA] p-6 md:p-7">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-2xl">
                  The Details
                </h3>
                <Gem size={21} className="text-[#B59461]" />
              </div>

              <div className="space-y-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B59461] mb-2">
                    Description
                  </span>
                  <p className="text-sm text-[#6D5961] leading-7">
                    {p.longDescription || p.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[#D9BE91]/40 pt-5">
                  <span className="text-xs uppercase tracking-wider text-[#806D73]">
                    Material
                  </span>
                  <span className="text-sm font-semibold text-[#4E1E3A]">
                    {p.quality}
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-[#D9BE91]/40 pt-5">
                  <span className="text-xs uppercase tracking-wider text-[#806D73]">
                    Availability
                  </span>

                  <span className={`flex items-center gap-2 text-sm font-semibold ${
                    isInStock ? 'text-[#52734C]' : 'text-red-700'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${
                      isInStock ? 'bg-[#52734C]' : 'bg-red-600'
                    }`} />
                    {isInStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>
            </div>

            {/* QUANTITY + ADD TO BAG */}
            <div className="mt-9">
              <span className="block text-xs uppercase tracking-[0.2em] font-semibold mb-4">
                Quantity
              </span>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center justify-between border border-[#D9BE91] bg-white h-[58px] w-full sm:w-36 px-3">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    disabled={qty <= 1}
                    aria-label="Decrease quantity"
                    className="p-2 text-[#4E1E3A] hover:text-[#B59461] disabled:opacity-30"
                  >
                    <Minus size={16} />
                  </button>

                  <span className="font-semibold text-sm tabular-nums">
                    {qty}
                  </span>

                  <button
                    onClick={() => setQty(Math.min(maxQty, qty + 1))}
                    disabled={!isInStock || qty >= maxQty}
                    aria-label="Increase quantity"
                    className="p-2 text-[#4E1E3A] hover:text-[#B59461] disabled:opacity-30"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  onClick={handleAddToBag}
                  disabled={!isInStock}
                  className={`group flex-1 h-[58px] flex items-center justify-center gap-4 uppercase tracking-[0.18em] text-xs font-bold transition-all duration-300 ${
                    !isInStock
                      ? 'bg-[#A99DA1] text-white cursor-not-allowed'
                      : added
                        ? 'bg-[#52734C] text-white'
                        : 'bg-[#4E1E3A] text-white hover:bg-[#B59461] hover:text-[#3A152B]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check size={18} />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} />
                      {isInStock ? 'Add to Bag' : 'Unavailable'}
                      {isInStock && (
                        <ArrowRight
                          size={17}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      )}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* WISHLIST */}
            <button
              onClick={() => toggle(p)}
              className="flex items-center gap-3 mt-7 text-sm text-[#806D73] hover:text-[#4E1E3A] transition-colors"
            >
              <Heart
                size={19}
                fill={isSaved ? 'currentColor' : 'none'}
                className={isSaved ? 'text-[#A14B68]' : ''}
              />
              {isSaved ? 'Added to your wishlist' : 'Add to wishlist'}
            </button>

            {/* SERVICE BENEFITS */}
            <div className="grid grid-cols-3 gap-3 border-t border-[#D9BE91]/50 mt-9 pt-8">
              <div className="text-center">
                <Truck size={23} className="mx-auto text-[#B59461]" strokeWidth={1.4} />
                <p className="text-[10px] uppercase tracking-wider text-[#806D73] mt-3 leading-5">
                  Complimentary
                  <br />
                  Shipping
                </p>
              </div>

              <div className="text-center border-x border-[#D9BE91]/40">
                <Gift size={23} className="mx-auto text-[#B59461]" strokeWidth={1.4} />
                <p className="text-[10px] uppercase tracking-wider text-[#806D73] mt-3 leading-5">
                  Gift
                  <br />
                  Packaging
                </p>
              </div>

              <div className="text-center">
                <ShieldCheck size={23} className="mx-auto text-[#B59461]" strokeWidth={1.4} />
                <p className="text-[10px] uppercase tracking-wider text-[#806D73] mt-3 leading-5">
                  Secure
                  <br />
                  Shopping
                </p>
              </div>
            </div>

            <p className="text-xs text-[#806D73] mt-7 leading-6">
              Complimentary shipping on orders over $250.
              Thoughtful gift packaging included.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="bg-white py-20 md:py-28 px-5 md:px-10">
          <div className="max-w-[1450px] mx-auto">

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-9 h-px bg-[#B59461]" />
                  <span className="text-[#B59461] text-xs uppercase tracking-[0.3em] font-bold">
                    Curated For You
                  </span>
                </div>

                <h2 className="font-serif text-5xl md:text-6xl">
                  You may also <i className="text-[#B59461]">love.</i>
                </h2>
              </div>

              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.17em] font-semibold text-[#4E1E3A] hover:text-[#B59461] transition-colors"
              >
                Explore all pieces
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-7 gap-y-10">
              {relatedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

    </main>
  );
}
