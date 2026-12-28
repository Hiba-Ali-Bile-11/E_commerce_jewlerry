
// import { motion } from 'framer-motion';
// import { MessageCircle } from 'lucide-react';

// export default function WhatsAppButton() {
//   return (
//     <motion.a
//       href="https://wa.me/252619977139?text=Hello%20ELORIA%2C%20I%20would%20like%20to%20know%20more%20about%20your%20jewelry%20products."
//       target="_blank"
//       rel="noopener noreferrer"
//       aria-label="Chat with ELORIA on WhatsApp"
//       whileHover={{ scale: 1.12 }}
//       whileTap={{ scale: 0.9 }}
//       className="fixed bottom-6 right-6 z-[100] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/25 transition-shadow hover:shadow-xl"
//     >
//       <motion.span
//         animate={{ rotate: 360 }}
//         transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
//       >
//         <MessageCircle size={30} strokeWidth={2.2} />
//       </motion.span>

//       <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/30" />
//     </motion.a>
//   );
// }





import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaWhatsapp,
  FaTiktok,
  FaSnapchatGhost
} from 'react-icons/fa';
import { MessageCircle, X } from 'lucide-react';


export default function SocialMediaButtons() {

  const [isOpen, setIsOpen] = useState(false);

  const socials = [
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      link: 'https://wa.me/252619977139',
      color: '#25D366',
      textColor: '#fff'
    },
    {
      name: 'TikTok',
      icon: FaTiktok,
      link: 'https://www.tiktok.com/@haffzaaaa',
      color: '#000000',
      textColor: '#fff'
    },
    {
      name: 'Snapchat',
      icon: FaSnapchatGhost,
      link: 'https://www.snapchat.com/add/haifa-mahamutt',
      color: '#FFFC00',
      textColor: '#000'
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-center gap-3">

      <AnimatePresence>
        {isOpen && socials.map((social, index) => {
          const Icon = social.icon;

          return (
            <motion.a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: 20 }}
              transition={{ delay: index * 0.1 }}
              style={{
                backgroundColor: social.color,
                color: social.textColor
              }}
              className="flex h-12 w-12 items-center justify-center rounded-full shadow-lg"
            >
              <Icon size={25} />
            </motion.a>
          );
        })}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle social media menu"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-white shadow-xl"
      >
        {isOpen ? <X size={28} /> : <MessageCircle  size={27} />}
      </motion.button>

    </div>
  );
}
