
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Heart,
  Leaf,
  Sparkles,
  Gem,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { editorialImage } from '../images/products';

const values = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Our Mission',
    description:
      'To create meaningful jewelry that celebrates individuality, confidence and the beauty of every moment.',
  },
  {
    number: '02',
    icon: Heart,
    title: 'Our Vision',
    description:
      'To become a symbol of timeless elegance, where every piece carries a feeling worth keeping.',
  },
  {
    number: '03',
    icon: Leaf,
    title: 'Our Philosophy',
    description:
      'Thoughtful design, beautiful details and quality that make every piece feel truly special.',
  },
];

export default function About() {
  return (
    <main className="bg-[#F5EFE8] text-[#3A152B] overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-[650px] md:min-h-[760px] bg-[#3A152B] overflow-hidden">

        <div className="absolute inset-0">
          <img
            src={editorialImage}
            alt="ELORIA fine jewelry"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2B1020] via-[#3A152B]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B1020]/80 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 min-h-[650px] md:min-h-[760px] flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl pt-16"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-px bg-[#B59461]" />
              <span className="text-[#D9BE91] uppercase tracking-[0.35em] text-xs font-semibold">
                The World of ELORIA
              </span>
            </div>

            <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[108px] leading-[0.98] text-[#FFF9F2]">
              Jewelry with
              <br />
              <span className="italic text-[#D9BE91]">
                a feeling.
              </span>
            </h1>

            <p className="mt-9 max-w-lg text-[#F5EFE8]/80 text-base md:text-lg leading-8">
              More than something beautiful to wear.
              A reflection of who you are, what you love,
              and the moments you never want to forget.
            </p>

            <Link
              to="/shop"
              className="group inline-flex items-center gap-5 mt-10 bg-[#B59461] hover:bg-[#D9BE91] text-[#2B1020] px-8 py-5 uppercase tracking-[0.18em] text-xs font-bold transition-all duration-300"
            >
              Discover the collection
              <ArrowRight
                size={17}
                className="group-hover:translate-x-2 transition-transform"
              />
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-9 right-10 hidden md:flex items-center gap-3 text-[#D9BE91]">
          <span className="w-12 h-px bg-[#B59461]" />
          <span className="uppercase tracking-[0.3em] text-[10px]">
            EST. WITH LOVE
          </span>
        </div>
      </section>

      {/* STORY */}
      <section className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-14 md:gap-24 items-center">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#B59461] uppercase tracking-[0.35em] text-xs font-bold">
              Our Story
            </span>

            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.08] mt-7">
              A story told
              <br />
              through <span className="italic text-[#B59461]">details.</span>
            </h2>

            <div className="w-16 h-px bg-[#B59461] my-9" />

            <p className="text-[#5E4A51] text-base md:text-lg leading-9">
              ELORIA was created around one beautiful belief:
              jewelry should mean something. It can remind you
              of a special person, celebrate a new beginning,
              or make an ordinary moment unforgettable.
            </p>

            <p className="text-[#5E4A51] text-base md:text-lg leading-9 mt-6">
              Every design is inspired by the balance between
              modern elegance and timeless beauty. We believe
              the smallest details can hold the greatest meaning.
            </p>

            <div className="flex items-center gap-4 mt-10">
              <Gem className="text-[#B59461]" size={29} strokeWidth={1.3} />
              <span className="font-serif italic text-xl text-[#4E1E3A]">
                Made to be treasured.
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="absolute -top-5 -right-5 w-full h-full border border-[#B59461]" />

            <div className="relative overflow-hidden aspect-[4/5] bg-[#EAE0D6]">
              <img
                src={editorialImage}
                alt="ELORIA timeless jewelry"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>

            <div className="absolute -bottom-8 -left-7 bg-[#4E1E3A] text-[#FFF9F2] p-7 md:p-9 max-w-[230px] shadow-xl">
              <span className="text-[#D9BE91] text-xs tracking-[0.3em] uppercase">
                ELORIA
              </span>
              <p className="font-serif text-2xl italic mt-3 leading-snug">
                Elegance in every detail.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#3A152B] py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1300px] mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
            <span className="text-[#D9BE91] uppercase tracking-[0.35em] text-xs font-semibold">
              What We Believe
            </span>

            <h2 className="font-serif text-5xl md:text-7xl text-[#FFF9F2] mt-6">
              The heart of
              <span className="italic text-[#D9BE91]"> ELORIA.</span>
            </h2>

            <p className="text-[#F5EFE8]/65 mt-6 leading-8">
              The values behind every design, every detail
              and every experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="group relative border border-[#B59461]/30 bg-[#4E1E3A]/45 p-9 md:p-11 min-h-[340px] hover:bg-[#542442] hover:border-[#D9BE91]/70 transition-all duration-500"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[#D9BE91] text-sm tracking-[0.2em]">
                      {item.number}
                    </span>

                    <Icon
                      size={30}
                      strokeWidth={1.3}
                      className="text-[#D9BE91] group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <div className="w-10 h-px bg-[#B59461] mt-12 mb-7 group-hover:w-20 transition-all duration-500" />

                  <h3 className="font-serif text-3xl text-[#FFF9F2]">
                    {item.title}
                  </h3>

                  <p className="text-[#F5EFE8]/65 leading-8 mt-5">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-28 md:py-36 px-6 text-center overflow-hidden bg-[#EAE0D6]">

        <div className="absolute top-10 left-10 text-[#B59461]/40">
          <Sparkles size={55} strokeWidth={0.8} />
        </div>

        <div className="absolute bottom-10 right-10 text-[#B59461]/40">
          <Gem size={65} strokeWidth={0.7} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl mx-auto"
        >
          <span className="text-[#B59461] uppercase tracking-[0.35em] text-xs font-bold">
            Your Story Starts Here
          </span>

          <h2 className="font-serif text-5xl md:text-7xl leading-tight mt-7">
            Find something
            <br />
            <span className="italic text-[#B59461]">
              unforgettable.
            </span>
          </h2>

          <p className="text-[#5E4A51] leading-8 mt-7 max-w-lg mx-auto">
            Discover pieces that feel personal, look beautiful
            and stay with you through every chapter.
          </p>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-5 mt-10 bg-[#4E1E3A] text-white px-10 py-5 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-[#B59461] hover:text-[#3A152B] transition-all duration-300"
          >
            Explore ELORIA
            <ArrowUpRight
              size={17}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </Link>
        </motion.div>
      </section>

    </main>
  );
}
