
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  ArrowUpRight,
  Send,
  Sparkles,
  Clock
} from 'lucide-react';

const contactItems = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@eloria.example',
    href: 'mailto:hello@eloria.example',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+252 61 997 7139',
    href: 'https://wa.me/252619977139',
  },
  {
    icon: MapPin,
    label: 'Our Location',
    value: 'Online — Wherever you are',
    href: null,
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="bg-[#F5EFE8] text-[#3A152B] min-h-screen">

      {/* HERO */}
      <section className="relative bg-[#3A152B] overflow-hidden py-20 md:py-28 px-6">

        <div className="absolute -top-32 -right-20 w-[400px] h-[400px] rounded-full border border-[#B59461]/20" />
        <div className="absolute -top-20 -right-10 w-[300px] h-[300px] rounded-full border border-[#B59461]/20" />

        <div className="relative max-w-[1300px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-3 mb-7">
              <span className="w-10 h-px bg-[#B59461]" />
              <span className="text-[#D9BE91] text-xs uppercase tracking-[0.4em] font-semibold">
                Contact ELORIA
              </span>
              <span className="w-10 h-px bg-[#B59461]" />
            </div>

            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-[#FFF9F2] leading-none">
              We'd love
              <span className="italic text-[#D9BE91]"> to hear.</span>
            </h1>

            <p className="text-[#F5EFE8]/65 text-base md:text-lg mt-7">
              Every beautiful connection begins with a conversation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="px-5 md:px-10 py-16 md:py-24">
        <div className="max-w-[1250px] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-stretch">

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white p-7 md:p-12 shadow-[0_15px_60px_rgba(58,21,43,0.07)] border border-[#EAE0D6]"
          >
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="text-[#B59461] text-xs uppercase tracking-[0.3em] font-bold">
                  Get In Touch
                </span>
                <h2 className="font-serif text-4xl md:text-5xl mt-3">
                  Send us a <i className="text-[#B59461]">message.</i>
                </h2>
              </div>

              <div className="hidden sm:flex w-14 h-14 rounded-full bg-[#F5EFE8] items-center justify-center text-[#B59461]">
                <Mail size={25} strokeWidth={1.4} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

              <div className="grid sm:grid-cols-2 gap-6">
                <label className="block">
                  <span className="block text-xs uppercase tracking-[0.16em] font-semibold mb-3 text-[#4E1E3A]">
                    Your Name
                  </span>
                  <input
                    required
                    type="text"
                    placeholder="Your full name"
                    className="w-full bg-[#F5EFE8]/70 border border-[#EAE0D6] px-5 py-4 text-sm text-[#3A152B] placeholder:text-[#9A8790] outline-none focus:border-[#B59461] focus:bg-white transition-all"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs uppercase tracking-[0.16em] font-semibold mb-3 text-[#4E1E3A]">
                    Email Address
                  </span>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-[#F5EFE8]/70 border border-[#EAE0D6] px-5 py-4 text-sm text-[#3A152B] placeholder:text-[#9A8790] outline-none focus:border-[#B59461] focus:bg-white transition-all"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-xs uppercase tracking-[0.16em] font-semibold mb-3 text-[#4E1E3A]">
                  Subject
                </span>
                <input
                  required
                  type="text"
                  placeholder="How can we help you?"
                  className="w-full bg-[#F5EFE8]/70 border border-[#EAE0D6] px-5 py-4 text-sm text-[#3A152B] placeholder:text-[#9A8790] outline-none focus:border-[#B59461] focus:bg-white transition-all"
                />
              </label>

              <label className="block">
                <span className="block text-xs uppercase tracking-[0.16em] font-semibold mb-3 text-[#4E1E3A]">
                  Your Message
                </span>
                <textarea
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full resize-none bg-[#F5EFE8]/70 border border-[#EAE0D6] px-5 py-4 text-sm text-[#3A152B] placeholder:text-[#9A8790] outline-none focus:border-[#B59461] focus:bg-white transition-all"
                />
              </label>

              <button
                type="submit"
                className="group w-full sm:w-auto flex items-center justify-center gap-5 bg-[#4E1E3A] hover:bg-[#B59461] text-white hover:text-[#3A152B] px-10 py-5 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300"
              >
                Send Message
                <Send
                  size={16}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </button>

              {sent && (
                <p className="text-sm text-[#4E1E3A] bg-[#F5EFE8] border border-[#B59461]/40 p-4">
                  Thank you for contacting ELORIA. This demo does not send messages to a server yet.
                </p>
              )}
            </form>
          </motion.div>

          {/* CONTACT DETAILS */}
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative bg-[#4E1E3A] text-[#FFF9F2] p-8 md:p-12 overflow-hidden flex flex-col"
          >
            <div className="absolute -right-24 -top-20 w-72 h-72 rounded-full border border-[#D9BE91]/20" />
            <div className="absolute -right-12 -top-8 w-48 h-48 rounded-full border border-[#D9BE91]/20" />

            <div className="relative">
              <span className="text-[#D9BE91] text-xs uppercase tracking-[0.3em] font-semibold">
                Contact Details
              </span>

              <h2 className="font-serif text-5xl md:text-6xl leading-tight mt-5">
                Let's make
                <br />
                <i className="text-[#D9BE91]">something</i>
                <br />
                beautiful.
              </h2>

              <p className="text-[#F5EFE8]/65 leading-8 mt-6 max-w-sm">
                Have a question about our jewelry or need help with an order?
                We're always happy to help.
              </p>
            </div>

            <div className="relative space-y-8 mt-14">
              {contactItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-5 group"
                  >
                    <div className="w-14 h-14 shrink-0 flex items-center justify-center border border-[#D9BE91]/35 text-[#D9BE91] group-hover:bg-[#D9BE91] group-hover:text-[#3A152B] transition-all duration-300">
                      <Icon size={22} strokeWidth={1.4} />
                    </div>

                    <div className="min-w-0">
                      <span className="block text-[#D9BE91] text-[10px] uppercase tracking-[0.25em] mb-2">
                        {item.label}
                      </span>

                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="text-sm md:text-base text-[#FFF9F2] hover:text-[#D9BE91] transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm md:text-base text-[#FFF9F2]">
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative border-t border-[#D9BE91]/25 mt-14 pt-8">
              <div className="flex items-center gap-3 text-[#D9BE91]">
                <Clock size={17} />
                <span className="text-xs uppercase tracking-[0.2em]">
                  Customer Support
                </span>
              </div>

              <p className="text-sm text-[#F5EFE8]/65 mt-3">
                We aim to reply within one business day.
              </p>

              <div className="flex items-center gap-4 mt-8">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 border border-[#D9BE91]/35 flex items-center justify-center text-[#D9BE91] hover:bg-[#D9BE91] hover:text-[#3A152B] transition-all"
                >
                  <Instagram size={19} />
                </a>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-11 h-11 border border-[#D9BE91]/35 flex items-center justify-center text-[#D9BE91] hover:bg-[#D9BE91] hover:text-[#3A152B] transition-all"
                >
                  <Facebook size={19} />
                </a>
              </div>
            </div>

            <Sparkles
              size={45}
              strokeWidth={0.8}
              className="absolute bottom-8 right-8 text-[#D9BE91]/20"
            />
          </motion.aside>
        </div>
      </section>

      {/* BOTTOM STRIP */}
      <section className="bg-[#EAE0D6] py-12 px-6">
        <div className="max-w-[1250px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="font-serif text-3xl tracking-[0.15em] text-[#4E1E3A]">
              ELORIA
            </span>
            <p className="text-[#806D73] text-xs tracking-[0.15em] mt-2 uppercase">
              Fine Jewelry · Timeless Elegance
            </p>
          </div>

          <a
            href="mailto:hello@eloria.example"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-[#4E1E3A] hover:text-[#B59461] transition-colors"
          >
            Say Hello
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

    </main>
  );
}
