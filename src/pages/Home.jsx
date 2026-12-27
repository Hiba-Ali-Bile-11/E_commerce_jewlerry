
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Gem,
  Star,
  CircleCheck,
} from "lucide-react";

import HeroSlider from "../components/HeroSlider";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import { categories, products } from "../data/products";
import { editorialImage } from "../images/products";

export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestseller).slice(0, 4);

  const newArrivals = [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);

  const benefits = [
    {
      icon: Sparkles,
      number: "01",
      title: "Made with intention",
      description:
        "Every detail is thoughtfully considered, creating pieces you'll treasure for years.",
    },
    {
      icon: Leaf,
      number: "02",
      title: "Conscious choices",
      description:
        "We believe beautiful jewelry should be created with care and consideration.",
    },
    {
      icon: Heart,
      number: "03",
      title: "Made to be yours",
      description:
        "Discover meaningful pieces that become part of your story and everyday rituals.",
    },
    {
      icon: ShieldCheck,
      number: "04",
      title: "Shopping with confidence",
      description:
        "Enjoy a seamless and secure experience from discovery to delivery.",
    },
  ];

  const ProductSection = ({
    eyebrow,
    title,
    italic,
    description,
    link,
    linkText,
    items,
    className = "",
  }) => (
    <section className={`py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#DED2C5] pb-7 sm:flex-row sm:items-end">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[3px] text-[#B59461]">
              <span className="h-[1px] w-7 bg-[#B59461]" />
              {eyebrow}
            </span>

            <h2 className="font-serif text-[36px] font-normal leading-tight text-[#3A152B] sm:text-[44px] lg:text-[52px]">
              {title} <i className="font-light text-[#B59461]">{italic}</i>
            </h2>

            {description && (
              <p className="mt-3 text-sm tracking-wide text-[#82766F]">
                {description}
              </p>
            )}
          </div>

          <Link
            to={link}
            className="group inline-flex w-fit items-center gap-3 border-b border-[#B59461] pb-2 text-[11px] font-semibold uppercase tracking-[1.8px] text-[#4E1E3A] transition-all hover:gap-5 hover:text-[#B59461]"
          >
            {linkText}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <main className="overflow-hidden bg-[#F5EFE8]">

      {/* HERO */}
      <HeroSlider />

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden bg-[#3A152B] px-5 py-16 text-center sm:py-20">
        <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full border border-[#B59461]/15" />
        <div className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full border border-[#B59461]/15" />

        <div className="relative mx-auto max-w-3xl">
          <span className="mb-5 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[4px] text-[#B59461]">
            <Sparkles size={14} />
            THE ART OF EVERYDAY ELEGANCE
            <Sparkles size={14} />
          </span>

          <h2 className="font-serif text-3xl font-normal leading-relaxed text-white sm:text-4xl lg:text-5xl">
            Jewelry is more than an accessory.
            <br />
            <i className="font-light text-[#D9BE91]">
              It's a feeling.
            </i>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65">
            Discover thoughtfully selected pieces that celebrate your
            individuality, capture meaningful moments, and make every day
            feel a little more special.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-3 border border-[#B59461] px-8 py-4 text-[10px] font-semibold uppercase tracking-[2px] text-white transition-all duration-300 hover:bg-[#B59461] hover:text-[#3A152B]"
          >
            Discover ELORIA
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[3px] text-[#B59461]">
                <span className="h-[1px] w-7 bg-[#B59461]" />
                FIND YOUR FOREVER PIECE
              </span>

              <h2 className="font-serif text-[38px] font-normal leading-tight text-[#3A152B] sm:text-5xl lg:text-[54px]">
                Meet your new{" "}
                <i className="font-light text-[#B59461]">
                  favorite.
                </i>
              </h2>

              <p className="mt-3 text-sm text-[#82766F]">
                Little treasures for every version of you.
              </p>
            </div>

            <Link
              to="/shop"
              className="group inline-flex w-fit items-center gap-3 border-b border-[#B59461] pb-2 text-[11px] font-semibold uppercase tracking-[1.8px] text-[#4E1E3A] transition-all hover:gap-5 hover:text-[#B59461]"
            >
              Shop all jewelry
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="category-grid">
            {categories.map((category, index) => (
              <CategoryCard
                key={category}
                name={category}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <ProductSection
        eyebrow="THE PIECES WE LOVE"
        title="Quietly"
        italic="captivating."
        description="Little details. Lasting impressions."
        link="/shop?featured=true"
        linkText="Discover the edit"
        items={featuredProducts}
        className="bg-[#F5EFE8]"
      />

      {/* EDITORIAL BANNER */}
      <section className="bg-[#EAE0D6]">
        <div className="mx-auto grid max-w-[1500px] md:grid-cols-2">
          <div className="relative min-h-[380px] overflow-hidden md:min-h-[600px]">
            <img
              src={editorialImage}
              alt="ELORIA fine jewelry collection"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3A152B]/25 to-transparent" />

            <div className="absolute bottom-7 left-7 border border-white/60 px-5 py-3 text-[9px] tracking-[3px] text-white sm:bottom-10 sm:left-10">
              ELORIA — EST. WITH LOVE
            </div>
          </div>

          <div className="flex items-center px-7 py-16 sm:px-12 lg:px-20 lg:py-24">
            <div className="max-w-lg">
              <span className="mb-6 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[3px] text-[#9A7848]">
                <Gem size={15} />
                A SMALL THING, WITH MEANING
              </span>

              <h2 className="font-serif text-[40px] font-normal leading-[1.2] text-[#3A152B] sm:text-5xl lg:text-[60px]">
                For the moments
                <br />
                you'll{" "}
                <i className="font-light text-[#A17D4D]">
                  always remember.
                </i>
              </h2>

              <p className="mt-7 max-w-md text-sm leading-8 text-[#70645E]">
                Some things are too lovely to save for later. Find a piece
                that feels like the beginning of something beautiful.
              </p>

              <Link
                to="/shop?category=Jewelry%20Sets"
                className="mt-9 inline-flex items-center gap-4 bg-[#3A152B] px-8 py-5 text-[10px] font-semibold uppercase tracking-[2px] text-white transition-all duration-300 hover:bg-[#B59461] hover:text-[#3A152B]"
              >
                Explore the collection
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <ProductSection
        eyebrow="MOST LOVED, FOR A REASON"
        title="The pieces you"
        italic="come back to."
        link="/shop?sort=price-high"
        linkText="Browse best sellers"
        items={bestSellers}
        className="bg-white"
      />

      {/* NEW ARRIVALS */}
      <ProductSection
        eyebrow="JUST ARRIVED"
        title="A fresh little"
        italic="something."
        link="/shop?sort=newest"
        linkText="See what's new"
        items={newArrivals}
        className="bg-[#F5EFE8]"
      />

      {/* BRAND BENEFITS */}
      <section className="bg-[#3A152B] px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-14 text-center">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[3px] text-[#B59461]">
              <Sparkles size={14} />
              THE ELORIA PROMISE
              <Sparkles size={14} />
            </span>

            <h2 className="font-serif text-4xl font-normal text-white sm:text-5xl">
              Beautiful in every{" "}
              <i className="font-light text-[#D9BE91]">detail.</i>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.number}
                  className="group relative border border-[#B59461]/25 bg-white/[0.035] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#B59461] hover:bg-white/[0.07] sm:p-8"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <Icon
                      size={27}
                      strokeWidth={1.3}
                      className="text-[#D9BE91] transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="font-serif text-sm text-[#B59461]/60">
                      {benefit.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-white">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-[13px] leading-7 text-white/55">
                    {benefit.description}
                  </p>

                  <div className="mt-7 h-[1px] w-10 bg-[#B59461] transition-all duration-500 group-hover:w-full" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-[#F5EFE8] px-5 py-24 text-center sm:py-32">
        <div className="mx-auto max-w-3xl">
          <span className="text-[10px] font-semibold tracking-[3px] text-[#B59461]">
            KIND WORDS, KEPT CLOSE
          </span>

          <div className="my-5 font-serif text-7xl leading-none text-[#B59461]/50">
            “
          </div>

          <blockquote className="font-serif text-[29px] font-normal leading-relaxed text-[#3A152B] sm:text-[40px] lg:text-[46px]">
            It feels like it was made for a moment I haven't had yet.
          </blockquote>

          <div className="my-7 flex justify-center gap-1 text-[#B59461]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={14} fill="currentColor" strokeWidth={1} />
            ))}
          </div>

          <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#82766F]">
            — AN ELORIA CUSTOMER
          </p>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative overflow-hidden bg-[#EAE0D6] px-5 py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#B59461]/20" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-[#B59461]/20" />

        <div className="relative mx-auto max-w-2xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[3px] text-[#9A7848]">
            <Sparkles size={14} />
            A LITTLE ELORIA IN YOUR INBOX
          </span>

          <h2 className="font-serif text-[38px] font-normal text-[#3A152B] sm:text-5xl">
            Stay close to{" "}
            <i className="font-light text-[#B59461]">
              the good things.
            </i>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#70645E]">
            New collections, thoughtful notes, and a welcome treat on your
            first order.
          </p>

          {subscribed ? (
            <div className="mx-auto mt-9 flex max-w-lg items-center justify-center gap-3 border border-[#B59461] bg-white/60 px-5 py-5 text-sm text-[#3A152B]">
              <CircleCheck size={19} className="text-[#9A7848]" />
              Thank you — your note is on its way.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
                setEmail("");
              }}
              className="mx-auto mt-9 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="min-w-0 flex-1 border border-[#CDBEAE] bg-white/70 px-5 py-4 text-sm text-[#3A152B] outline-none transition-all placeholder:text-[#A69A90] focus:border-[#B59461]"
              />

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 bg-[#3A152B] px-7 py-4 text-[10px] font-semibold uppercase tracking-[2px] text-white transition-all duration-300 hover:bg-[#B59461] hover:text-[#3A152B]"
              >
                Join us
                <ArrowUpRight size={16} />
              </button>
            </form>
          )}

          <p className="mt-5 text-[10px] tracking-wide text-[#93847A]">
            By subscribing, you agree to our occasional notes. Unsubscribe
            whenever.
          </p>
        </div>
      </section>
    </main>
  );
}
