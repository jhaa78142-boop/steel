import { ImageIcon } from "lucide-react";

/**
 * Placeholder block standing in for client-supplied product photography.
 * Swap the children for an <img> tag once real images are available —
 * see README.md "Adding product images" for instructions.
 */
export default function ImagePlaceholder({ label, className = "", aspect = "aspect-[4/3]" }) {
  return (
    <div
      className={`relative ${aspect} w-full overflow-hidden bg-gradient-to-br from-deep via-ink to-deep flex items-center justify-center ${className}`}
    >
      <div className="absolute inset-0 grid-texture opacity-30" />
      <div className="relative flex flex-col items-center gap-2 text-steel/70">
        <ImageIcon size={28} strokeWidth={1.5} />
        {label && <span className="text-[11px] uppercase tracking-wider text-center px-4">{label}</span>}
      </div>
    </div>
  );
}
