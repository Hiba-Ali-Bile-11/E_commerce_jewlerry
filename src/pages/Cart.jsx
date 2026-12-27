
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  ShieldCheck,
  Gift,
  Sparkles,
  Gem,
  X,
} from "lucide-react";

import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, quantity, remove, total } = useCart();

  const shipping = total >= 250 || total === 0 ? 0 : 15;
  const grandTotal = total + shipping;

  return (
    <main className="min-h-screen bg-[#F5EFE8]">

      {/* PAGE HEADER */}
      <section className="relative overflow-hidden bg-[#3A152B] px-5 py-14 sm:py-20">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-[#B59461]/15" />
        <div className="pointer-events-none absolute -bottom-36 -right-20 h-96 w-96 rounded-full border border-[#B59461]/15" />

        <div className="relative mx-auto max-w-[1400px]">
          <Link
            to="/shop"
            className="mb-8 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[2px] text-white/60 transition-colors hover:text-[#D9BE91]"
          >
            <ArrowLeft size={15} />
            Continue shopping
          </Link>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="mb-4 flex items-center gap-2 text-[10px] font-semibold tracking-[3px] text-[#B59461]">
                <Gem size={14} />
                YOUR ELORIA SELECTION
              </span>

              <h1 className="font-serif text-[43px] font-normal leading-tight text-white sm:text-6xl lg:text-[68px]">
                Your shopping <i className="font-light text-[#D9BE91]">bag.</i>
              </h1>
            </div>

            <div className="flex items-center gap-3 text-white/70">
              <ShoppingBag size={19} className="text-[#B59461]" />
              <span className="text-[11px] uppercase tracking-[2px]">
                {cart.length} {cart.length === 1 ? "Item" : "Items"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {cart.length > 0 ? (
        <section className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16 lg:px-14">

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_390px] xl:gap-16">

            {/* CART ITEMS */}
            <div>
              <div className="mb-7 flex items-center justify-between border-b border-[#DCCFC2] pb-5">
                <h2 className="font-serif text-2xl text-[#3A152B] sm:text-3xl">
                  Your selection
                </h2>

                <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#A18C7B]">
                  {cart.length} PRODUCTS
                </span>
              </div>

              <div className="space-y-5">
                {cart.map((p) => (
                  <article
                    key={p.id}
                    className="group relative flex gap-4 border border-[#E7DDD2] bg-white p-3 shadow-[0_4px_18px_rgba(58,21,43,0.03)] transition-all duration-500 hover:border-[#B59461]/60 hover:shadow-[0_12px_30px_rgba(58,21,43,0.08)] sm:gap-7 sm:p-5"
                  >
                    {/* PRODUCT IMAGE */}
                    <Link
                      to={`/product/${p.id}`}
                      className="relative h-[145px] w-[115px] shrink-0 overflow-hidden bg-[#F5EFE8] sm:h-[190px] sm:w-[165px]"
                    >
                      {p.images?.[0] ? (
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.style.visibility = "hidden";
                          }}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Gem className="text-[#B59461]" size={30} />
                        </div>
                      )}
                    </Link>

                    {/* PRODUCT DETAILS */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between py-1">

                      <div>
                        <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[2px] text-[#B59461]">
                          {p.category}
                        </span>

                        <Link
                          to={`/product/${p.id}`}
                          className="block font-serif text-[19px] leading-snug text-[#3A152B] transition-colors hover:text-[#B59461] sm:text-[25px]"
                        >
                          {p.name}
                        </Link>

                        {p.quality && (
                          <p className="mt-2 text-[11px] tracking-wide text-[#94867D]">
                            {p.quality}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                        {/* QUANTITY */}
                        <div className="flex h-9 items-center border border-[#DED2C5] bg-[#FAF7F3]">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => quantity(p.id, p.quantity - 1)}
                            className="flex h-9 w-9 items-center justify-center text-[#4E1E3A] transition-colors hover:bg-[#3A152B] hover:text-white"
                          >
                            <Minus size={13} />
                          </button>

                          <span className="min-w-[30px] text-center text-[12px] font-semibold text-[#3A152B]">
                            {p.quantity}
                          </span>

                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => quantity(p.id, p.quantity + 1)}
                            className="flex h-9 w-9 items-center justify-center text-[#4E1E3A] transition-colors hover:bg-[#3A152B] hover:text-white"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        {/* PRICE */}
                        <span className="font-serif text-[20px] font-medium text-[#4E1E3A] sm:text-2xl">
                          ${(p.price * p.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* REMOVE BUTTON */}
                    <button
                      type="button"
                      onClick={() => remove(p.id)}
                      aria-label={`Remove ${p.name}`}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-[#A18C7B] transition-all hover:border-[#E5C6C6] hover:bg-[#FCEEEE] hover:text-[#A23E45] sm:right-5 sm:top-5"
                    >
                      <Trash2 size={16} />
                    </button>
                  </article>
                ))}
              </div>

              {/* CONTINUE SHOPPING */}
              <Link
                to="/shop"
                className="group mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#4E1E3A] transition-colors hover:text-[#B59461]"
              >
                <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                Continue exploring
              </Link>
            </div>

            {/* ORDER SUMMARY */}
            <aside className="border border-[#B59461]/40 bg-[#3A152B] p-6 text-white shadow-[0_20px_50px_rgba(58,21,43,0.15)] sm:p-8 lg:sticky lg:top-28">

              <div className="mb-7 border-b border-white/15 pb-6">
                <span className="mb-3 block text-[9px] font-semibold uppercase tracking-[3px] text-[#B59461]">
                  ELORIA CHECKOUT
                </span>

                <h2 className="font-serif text-3xl">
                  Order <i className="font-light text-[#D9BE91]">summary.</i>
                </h2>
              </div>

              {/* ITEMS COUNT */}
              <div className="mb-5 flex items-center justify-between text-[12px] text-white/65">
                <span>Items ({cart.reduce((sum, p) => sum + p.quantity, 0)})</span>
                <span className="text-white">${total.toLocaleString()}</span>
              </div>

              {/* SHIPPING */}
              <div className="mb-6 flex items-center justify-between gap-3 text-[12px]">
                <span className="text-white/65">Shipping</span>

                {shipping === 0 ? (
                  <span className="text-[#D9BE91]">Complimentary</span>
                ) : (
                  <span className="text-white">${shipping.toFixed(2)}</span>
                )}
              </div>

              {shipping === 0 && (
                <div className="mb-6 flex items-center gap-2 border border-[#B59461]/30 bg-white/[0.04] px-3 py-3 text-[10px] text-[#D9BE91]">
                  <Sparkles size={15} />
                  You've unlocked complimentary shipping.
                </div>
              )}

              <div className="mb-7 border-t border-white/15 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[2px] text-white/70">
                    Total
                  </span>

                  <span className="font-serif text-3xl text-[#D9BE91]">
                    ${grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* CHECKOUT BUTTON */}
              <button
                type="button"
                onClick={() =>
                  alert(
                    "Checkout is a demo. Connect a payment provider to accept orders."
                  )
                }
                className="group flex w-full items-center justify-center gap-3 bg-[#B59461] px-5 py-5 text-[10px] font-bold uppercase tracking-[2px] text-[#3A152B] transition-all duration-300 hover:bg-[#D9BE91]"
              >
                Continue to checkout
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              {/* TRUST */}
              <div className="mt-7 space-y-4 border-t border-white/15 pt-6">
                <div className="flex items-center gap-3 text-[10px] tracking-wide text-white/65">
                  <ShieldCheck size={17} className="text-[#D9BE91]" />
                  Secure shopping experience
                </div>

                <div className="flex items-center gap-3 text-[10px] tracking-wide text-white/65">
                  <Gift size={17} className="text-[#D9BE91]" />
                  Thoughtful gift packaging
                </div>
              </div>
            </aside>
          </div>
        </section>
      ) : (

        /* EMPTY CART */
        <section className="flex min-h-[550px] items-center justify-center px-5 py-20">
          <div className="w-full max-w-xl border border-[#E1D4C7] bg-white px-7 py-14 text-center shadow-[0_15px_45px_rgba(58,21,43,0.06)] sm:px-14">

            <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full border border-[#B59461]/40 bg-[#F5EFE8]">
              <ShoppingBag
                size={35}
                strokeWidth={1.2}
                className="text-[#4E1E3A]"
              />
            </div>

            <span className="mb-4 block text-[9px] font-semibold uppercase tracking-[3px] text-[#B59461]">
              YOUR NEXT FAVORITE IS WAITING
            </span>

            <h2 className="font-serif text-3xl leading-tight text-[#3A152B] sm:text-4xl">
              A little room for{" "}
              <i className="font-light text-[#B59461]">something lovely.</i>
            </h2>

            <p className="mx-auto mt-5 max-w-sm text-[13px] leading-7 text-[#93847A]">
              Your shopping bag is waiting for a piece that feels like you.
              Discover something beautiful from ELORIA.
            </p>

            <Link
              to="/shop"
              className="group mx-auto mt-8 inline-flex items-center justify-center gap-3 bg-[#3A152B] px-9 py-5 text-[10px] font-semibold uppercase tracking-[2px] text-white transition-all duration-300 hover:bg-[#B59461] hover:text-[#3A152B]"
            >
              Explore the collection
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
