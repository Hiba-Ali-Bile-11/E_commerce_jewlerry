import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import {
  ArrowLeft,
  ArrowRight,
  Sparkles
} from 'lucide-react';

import { Link } from 'react-router-dom';
import { categoryImages } from '../images/products';

const slides = [
  {
    eyebrow: 'THE ART OF FINE JEWELRY',
    title: ['Elegance in', 'every detail.'],
    description:
      'Discover timeless jewelry designed to celebrate your beauty and make every moment unforgettable.',
    image: categoryImages.Necklaces,
    label: 'THE NECKLACE COLLECTION'
  },
  {
    eyebrow: 'BEAUTY WORTH TREASURING',
    title: ['Made to be', 'remembered.'],
    description:
      'Beautifully curated jewelry sets that bring sophistication and elegance to every occasion.',
    image: categoryImages['Jewelry Sets'],
    label: 'EXCLUSIVE JEWELRY SETS'
  },
  {
    eyebrow: 'A SYMBOL OF FOREVER',
    title: ['A timeless', 'kind of love.'],
    description:
      'Find the perfect ring that tells your story through beauty, meaning and exceptional details.',
    image: categoryImages.Rings,
    label: 'THE RING COLLECTION'
  },
  {
    eyebrow: 'REFINED AND RADIANT',
    title: ['Let your', 'beauty shine.'],
    description:
      'Elegant earrings designed to add a delicate touch of luxury to your everyday style.',
    image: categoryImages.Earrings,
    label: 'THE EARRINGS COLLECTION'
  }
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // PREVIOUS AND NEXT
  const move = (direction) => {
    setActive(
      (prev) => (prev + direction + slides.length) % slides.length
    );
  };

  const current = slides[active];

  return (
    <section className="relative isolate min-h-[560px] overflow-hidden bg-[#F5EFE8] lg:min-h-[640px]">

      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[400px] w-[400px] rounded-full bg-[#B59461]/10 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#4E1E3A]/10 blur-[110px]" />

      {/* MAIN CONTAINER */}
      <div className="mx-auto grid min-h-[560px] max-w-[1700px] items-center gap-6 px-6 py-10 sm:px-10 lg:min-h-[640px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-2 lg:px-16 xl:px-24">

        {/* LEFT CONTENT */}
        <div className="relative z-20 order-2 lg:order-1">

          <AnimatePresence mode="wait">

            <motion.div
              key={active}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1]
              }}
            >

              {/* EYEBROW */}
              <div className="mb-5 flex items-center gap-3">

                <span className="h-px w-10 bg-[#B59461]" />

                <span className="text-[9px] font-semibold uppercase tracking-[3px] text-[#8D6C45] sm:text-[10px]">
                  {current.eyebrow}
                </span>

                <Sparkles
                  size={14}
                  className="text-[#B59461]"
                />

              </div>

              {/* MAIN HEADING */}
              <h1 className="max-w-[550px] font-serif text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.04] tracking-[-2px] text-[#3A152B]">

                {current.title[0]}

                <br />

                <span className="italic text-[#A77E50]">
                  {current.title[1]}
                </span>

              </h1>

              {/* GOLD DIVIDER */}
              <div className="my-5 flex items-center gap-3">

                <span className="h-[2px] w-14 bg-[#B59461]" />

                <span className="h-1.5 w-1.5 rounded-full bg-[#B59461]" />

              </div>

              {/* DESCRIPTION */}
              <p className="max-w-[400px] text-xs leading-7 tracking-wide text-[#65545C] sm:text-sm">
                {current.description}
              </p>

              {/* BUTTONS */}
              <div className="mt-7 flex flex-wrap items-center gap-5">

                <Link
                  to="/shop"
                  className="group inline-flex min-h-[48px] items-center gap-4 bg-[#4E1E3A] px-6 text-[9px] font-semibold uppercase tracking-[2px] !text-white shadow-lg shadow-[#4E1E3A]/15 transition-all duration-500 hover:-translate-y-1 hover:bg-[#3A152B] hover:!text-white"
                >

                  Discover Collection

                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-2"
                  />

                </Link>

                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[2px] text-[#4E1E3A] transition-colors hover:text-[#B59461]"
                >

                  Our Story

                  <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>

                </Link>

              </div>

              {/* COLLECTION LABEL */}
              <div className="mt-8 flex items-center gap-3">

                <span className="h-px w-7 bg-[#B59461]" />

                <span className="text-[8px] font-semibold tracking-[2.5px] text-[#8D6C45]">
                  {current.label}
                </span>

              </div>

            </motion.div>

          </AnimatePresence>

        </div>

        {/* RIGHT IMAGE AREA */}
        <div className="relative order-1 flex h-[320px] items-center justify-center sm:h-[420px] lg:order-2 lg:h-[570px] xl:h-[610px]">

          {/* OUTER GOLD SHAPE */}
          <div
            className="pointer-events-none absolute h-full w-full border border-[#B59461]/45"
            style={{
              borderRadius: '55% 45% 48% 52% / 40% 48% 52% 60%',
              transform: 'rotate(-9deg)'
            }}
          />

          {/* SECOND DECORATIVE SHAPE */}
          <div
            className="pointer-events-none absolute h-[96%] w-[96%] border border-dashed border-[#B59461]/35"
            style={{
              borderRadius: '55% 45% 48% 52% / 40% 48% 52% 60%',
              transform: 'rotate(7deg)'
            }}
          />

          {/* GOLD GLOW */}
          <div className="pointer-events-none absolute h-[85%] w-[85%] rounded-full bg-[#B59461]/15 blur-[55px]" />

          {/* MAIN IMAGE */}
          <div
            className="relative z-10 h-[94%] w-[94%] overflow-hidden bg-[#E7D6BB] shadow-[0_25px_70px_rgba(58,21,43,0.20)]"
            style={{
              borderRadius: '55% 45% 48% 52% / 40% 48% 52% 60%'
            }}
          >

            <AnimatePresence mode="sync">

              <motion.img
                key={active}
                src={current.image}
                alt={current.label}
                initial={{
                  opacity: 0,
                  scale: 1.12
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  scale: 1.03
                }}
                transition={{
                  duration: 0.9,
                  ease: 'easeInOut'
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />

            </AnimatePresence>

            {/* IMAGE OVERLAY */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3A152B]/15 via-transparent to-white/5" />

          </div>

          {/* FLOATING SPARKLE */}
          <Sparkles
            size={26}
            className="absolute right-[3%] top-[8%] z-20 text-[#B59461]"
          />

          {/* FLOATING GOLD CIRCLE */}
          <div className="absolute bottom-[10%] left-[2%] z-20 flex h-12 w-12 items-center justify-center rounded-full border border-[#B59461]/60 bg-[#F5EFE8] text-[#A77E50] shadow-xl sm:h-14 sm:w-14">

            <Sparkles size={20} />

          </div>

          {/* SLIDE NUMBER */}
          <div className="absolute bottom-[7%] right-[2%] z-20 font-serif text-4xl italic text-[#4E1E3A]">
            0{active + 1}
          </div>

        </div>

      </div>

      {/* BOTTOM SLIDER CONTROLS */}
      <div className="absolute bottom-3 left-0 z-30 flex w-full items-center justify-between px-6 sm:px-12 lg:px-20">

        {/* INDICATORS */}
        <div className="flex items-center gap-2">

          {slides.map((slide, index) => (

            <button
              key={slide.label}
              onClick={() => setActive(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={active === index ? 'true' : undefined}
              className={`relative h-[3px] overflow-hidden transition-all duration-500 ${
                active === index
                  ? 'w-10 bg-[#4E1E3A]'
                  : 'w-5 bg-[#B59461]/40 hover:bg-[#B59461]'
              }`}
            >

              {active === index && (

                <motion.span
                  key={`progress-${active}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 3,
                    ease: 'linear'
                  }}
                  className="absolute inset-0 origin-left bg-[#B59461]"
                />

              )}

            </button>

          ))}

          <span className="ml-2 font-serif text-xs text-[#8D6C45]">
            0{active + 1} / 04
          </span>

        </div>

        {/* PREVIOUS / NEXT */}
        <div className="flex items-center gap-2">

          <button
            onClick={() => move(-1)}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B59461]/50 text-[#4E1E3A] transition-all duration-300 hover:border-[#4E1E3A] hover:bg-[#4E1E3A] hover:text-white"
          >
            <ArrowLeft size={15} />
          </button>

          <button
            onClick={() => move(1)}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B59461]/50 text-[#4E1E3A] transition-all duration-300 hover:border-[#4E1E3A] hover:bg-[#4E1E3A] hover:text-white"
          >
            <ArrowRight size={15} />
          </button>

        </div>

      </div>

    </section>
  );
}