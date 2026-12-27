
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

  // Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // Previous and Next
  const move = (direction) => {
    setActive(
      (prev) => (prev + direction + slides.length) % slides.length
    );
  };

  const current = slides[active];

  return (
    <section className="relative isolate min-h-[720px] overflow-hidden bg-[#F5EFE8] lg:min-h-[790px]">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[500px] w-[500px] rounded-full bg-[#B59461]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-48 right-0 -z-10 h-[550px] w-[550px] rounded-full bg-[#4E1E3A]/10 blur-[120px]" />

      {/* Main Container */}
      <div className="mx-auto grid min-h-[720px] max-w-[1700px] items-center gap-8 px-6 py-14 sm:px-10 lg:min-h-[790px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-2 lg:px-16 xl:px-24">

        {/* LEFT CONTENT */}
        <div className="relative z-20 order-2 lg:order-1">

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1]
              }}
            >

              {/* Eyebrow */}
              <div className="mb-7 flex items-center gap-3">

                <span className="h-px w-12 bg-[#B59461]" />

                <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#8D6C45] sm:text-xs">
                  {current.eyebrow}
                </span>

                <Sparkles
                  size={15}
                  className="text-[#B59461]"
                />

              </div>

              {/* Main Heading */}
              <h1 className="max-w-[650px] font-serif text-[clamp(3.5rem,6vw,6.7rem)] font-normal leading-[1.04] tracking-[-2px] text-[#3A152B]">

                {current.title[0]}

                <br />

                <span className="italic text-[#A77E50]">
                  {current.title[1]}
                </span>

              </h1>

              {/* Gold Divider */}
              <div className="my-7 flex items-center gap-3">

                <span className="h-[2px] w-16 bg-[#B59461]" />

                <span className="h-1.5 w-1.5 rounded-full bg-[#B59461]" />

              </div>

              {/* Description */}
              <p className="max-w-[430px] text-sm leading-8 tracking-wide text-[#65545C] sm:text-base">
                {current.description}
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-6">

                <Link
                  to="/shop"
                  className="group inline-flex min-h-[58px] items-center gap-5 bg-[#4E1E3A]  px-7 text-[10px] font-semibold uppercase tracking-[2px] text-[#F5EFE8] shadow-lg shadow-[#4E1E3A]/15 transition-all duration-500 hover:-translate-y-1 hover:bg-[#3A152B]"
                >

                  Discover Collection

                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-2"
                  />

                </Link>

                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#4E1E3A] transition-colors hover:text-[#B59461]"
                >

                  Our Story

                  <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>

                </Link>

              </div>

              {/* Collection Label */}
              <div className="mt-12 flex items-center gap-3">

                <span className="h-px w-8 bg-[#B59461]" />

                <span className="text-[9px] font-semibold tracking-[2.5px] text-[#8D6C45]">
                  {current.label}
                </span>

              </div>

            </motion.div>
          </AnimatePresence>

        </div>

        {/* RIGHT IMAGE AREA */}
        <div className="relative order-1 flex h-[460px] items-center justify-center sm:h-[570px] lg:order-2 lg:h-[720px] xl:h-[780px]">

          {/* Outer Gold Shape */}
          <div
            className="pointer-events-none absolute h-full w-full border border-[#B59461]/45"
            style={{
              borderRadius: '55% 45% 48% 52% / 40% 48% 52% 60%',
              transform: 'rotate(-9deg)'
            }}
          />

          {/* Second Decorative Shape */}
          <div
            className="pointer-events-none absolute h-[96%] w-[96%] border border-dashed border-[#B59461]/35"
            style={{
              borderRadius: '55% 45% 48% 52% / 40% 48% 52% 60%',
              transform: 'rotate(7deg)'
            }}
          />

          {/* Gold Glow */}
          <div className="pointer-events-none absolute h-[85%] w-[85%] rounded-full bg-[#B59461]/15 blur-[65px]" />

          {/* MAIN IMAGE - LARGE ORGANIC SHAPE */}
          <div
            className="relative z-10 h-[94%] w-[94%] overflow-hidden bg-[#E7D6BB] shadow-[0_30px_90px_rgba(58,21,43,0.20)]"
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

            {/* Image Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3A152B]/15 via-transparent to-white/5" />

          </div>

          {/* Floating Sparkle */}
          <Sparkles
            size={32}
            className="absolute right-[3%] top-[8%] z-20 text-[#B59461]"
          />

          {/* Floating Gold Circle */}
          <div className="absolute bottom-[10%] left-[2%] z-20 flex h-16 w-16 items-center justify-center rounded-full border border-[#B59461]/60 bg-[#F5EFE8] text-[#A77E50] shadow-xl">

            <Sparkles size={24} />

          </div>

          {/* Slide Number */}
          <div className="absolute right-[2%] bottom-[7%] z-20 font-serif text-5xl italic text-[#4E1E3A]">
            0{active + 1}
          </div>

        </div>

      </div>

      {/* BOTTOM SLIDER CONTROLS */}
      <div className="absolute bottom-5 left-0 z-30 flex w-full items-center justify-between px-7 sm:px-12 lg:px-20">

        {/* Indicators */}
        <div className="flex items-center gap-3">

          {slides.map((slide, index) => (

            <button
              key={slide.label}
              onClick={() => setActive(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={active === index ? 'true' : undefined}
              className={`relative h-[3px] overflow-hidden transition-all duration-500 ${
                active === index
                  ? 'w-12 bg-[#4E1E3A]'
                  : 'w-6 bg-[#B59461]/40 hover:bg-[#B59461]'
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

          <span className="ml-2 font-serif text-sm text-[#8D6C45]">
            0{active + 1} / 04
          </span>

        </div>

        {/* Previous / Next */}
        <div className="flex items-center gap-3">

          <button
            onClick={() => move(-1)}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B59461]/50 text-[#4E1E3A] transition-all duration-300 hover:border-[#4E1E3A] hover:bg-[#4E1E3A] hover:text-white"
          >
            <ArrowLeft size={17} />
          </button>

          <button
            onClick={() => move(1)}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B59461]/50 text-[#4E1E3A] transition-all duration-300 hover:border-[#4E1E3A] hover:bg-[#4E1E3A] hover:text-white"
          >
            <ArrowRight size={17} />
          </button>

        </div>

      </div>

    </section>
  );
}
