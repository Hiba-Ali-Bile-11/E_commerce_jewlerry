
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/252619977139?text=Hello%20ELORIA%2C%20I%20would%20like%20to%20know%20more%20about%20your%20jewelry%20products."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ELORIA on WhatsApp"
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-[100] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/25 transition-shadow hover:shadow-xl"
    >
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        <MessageCircle size={30} strokeWidth={2.2} />
      </motion.span>

      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/30" />
    </motion.a>
  );
}
