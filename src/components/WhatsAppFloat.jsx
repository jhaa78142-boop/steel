import { motion } from "framer-motion";
import { companyInfo } from "../data/products";

export default function WhatsAppFloat() {
  const message = encodeURIComponent("I want to enquire about your products");
  return (
    <motion.a
      href={`https://wa.me/${companyInfo.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4, type: "spring" }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 right-6 sm:bottom-6 sm:right-24 z-40 h-14 w-14 rounded-full bg-[#25D366] shadow-lg shadow-black/30 flex items-center justify-center"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      <svg viewBox="0 0 32 32" className="relative h-7 w-7 fill-white">
        <path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.36.7 4.56 1.92 6.43L4.6 27.2l5.9-1.55a11.96 11.96 0 0 0 5.54 1.39h.01c6.63 0 12.03-5.4 12.03-12.04C28.08 8.4 22.68 3 16.04 3Zm0 21.93h-.01a9.95 9.95 0 0 1-5.08-1.39l-.36-.22-3.78 1 1.01-3.69-.24-.38a9.9 9.9 0 0 1-1.53-5.27c0-5.51 4.49-10 10.01-10 5.51 0 10 4.49 10 10s-4.49 9.95-10.02 9.95Zm5.48-7.47c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.15-.15.34-.39.5-.59.17-.2.22-.34.34-.57.12-.22.06-.4-.04-.55-.1-.15-.6-1.45-.82-1.98-.22-.53-.45-.46-.62-.46-.15 0-.34-.02-.52-.02-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.24 0 1.32.97 2.6 1.1 2.78.13.18 1.85 2.82 4.48 3.84 2.63 1.02 2.63.68 3.1.64.47-.04 1.52-.62 1.73-1.22.21-.6.21-1.11.15-1.22-.06-.11-.25-.18-.55-.32Z" />
      </svg>
    </motion.a>
  );
}
