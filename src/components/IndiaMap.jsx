import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function IndiaMap() {
  // Mumbai coordinates (adjusted for new SVG viewBox)
  const mumbaiX = 320;
  const mumbaiY = 620;

  return (
    <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-teal-pale bg-gradient-to-br from-deep to-ink">
      <div className="absolute inset-0 grid-texture opacity-30" />
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <svg viewBox="0 0 600 750" className="w-full h-full max-h-full">
          {/* Detailed India Map Path */}
          <motion.path
            d="M 140 80 
               Q 100 120 85 200 
               Q 75 280 90 360 
               Q 100 420 130 480 
               Q 160 540 200 590 
               Q 250 640 320 670 
               Q 390 660 440 620 
               Q 480 570 500 510 
               Q 515 450 510 380 
               Q 505 310 485 250 
               Q 465 190 430 140 
               Q 395 100 350 85 
               Q 310 75 270 80 
               Q 230 90 195 100 
               Q 165 95 140 80 Z 
               
               M 410 110 
               Q 435 135 455 170 
               Q 465 200 468 235 
               Q 470 270 458 305 
               Q 445 335 420 355 
               Q 395 370 370 355 
               Q 350 340 342 315 
               Q 335 290 342 260 
               Q 350 230 370 200 
               Q 390 170 410 145 
               Q 420 130 410 110 Z 
               
               M 160 120 
               Q 140 160 135 200 
               Q 130 240 140 280 
               Q 150 315 170 345 
               Q 190 370 215 385 
               Q 240 395 265 385 
               Q 285 370 300 345 
               Q 315 320 320 290 
               Q 325 260 320 230 
               Q 315 200 300 175 
               Q 285 150 265 135 
               Q 245 125 220 125 
               Q 195 125 160 120 Z 
               
               M 280 420 
               Q 300 440 315 470 
               Q 330 500 335 535 
               Q 340 570 335 600 
               Q 330 625 315 645 
               Q 300 665 280 670 
               Q 255 665 240 645 
               Q 225 620 220 585 
               Q 215 550 220 515 
               Q 225 480 240 450 
               Q 255 430 280 420 Z 
               
               M 480 420 
               Q 500 440 510 480 
               Q 518 520 515 560 
               Q 512 595 495 625 
               Q 480 650 455 660 
               Q 430 665 410 650 
               Q 390 630 380 600 
               Q 370 570 372 535 
               Q 374 500 385 470 
               Q 395 445 420 430 
               Q 445 420 480 420 Z"
            fill="rgba(20, 184, 173, 0.15)"
            stroke="rgba(20, 184, 173, 0.5)"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
          />
          
          {/* Mumbai Pin */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2, type: "spring", stiffness: 200 }}
          >
            <motion.circle
              cx={mumbaiX}
              cy={mumbaiY}
              r="22"
              fill="rgba(20, 184, 173, 0.2)"
              animate={{ scale: [1, 1.6, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle cx={mumbaiX} cy={mumbaiY} r="7" fill="#14b8ad" />
            <text
              x={mumbaiX}
              y={mumbaiY + 40}
              textAnchor="middle"
              fill="#aab8b9"
              fontSize="13"
              fontFamily="system-ui"
              fontWeight="600"
            >
              MUMBAI, INDIA
            </text>
          </motion.g>

          {/* Decorative dots across major cities */}
          {[
            { x: 260, y: 180 }, // Delhi
            { x: 380, y: 240 }, // Kolkata
            { x: 280, y: 460 }, // Hyderabad
            { x: 210, y: 520 }, // Bangalore
            { x: 310, y: 540 }, // Chennai
            { x: 200, y: 350 }, // Jaipur
            { x: 420, y: 480 }, // Bhubaneswar
            { x: 240, y: 280 }, // Lucknow
            { x: 350, y: 380 }, // Nagpur
            { x: 180, y: 450 }  // Ahmedabad
          ].map((dot, i) => (
            <motion.circle
              key={i}
              cx={dot.x}
              cy={dot.y}
              r="2.5"
              fill="rgba(20, 184, 173, 0.5)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 + i * 0.1 }}
            />
          ))}
        </svg>
        
        {/* Overlay pin icon */}
        <motion.div
          className="absolute pointer-events-none"
          style={{ left: `${(mumbaiX / 600) * 100}%`, top: `${(mumbaiY / 750) * 100}%` }}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: -35, opacity: 1 }}
          transition={{ delay: 2.3, type: "spring" }}
        >
          <MapPin size={36} className="text-teal-light -translate-x-1/2" />
        </motion.div>
      </div>
    </div>
  );
}
