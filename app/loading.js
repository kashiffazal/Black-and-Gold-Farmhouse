import Image from "next/image";
import { Sparkles } from "lucide-react";

/**
 * Next.js App Router Ultra-Luxury Loading Screen
 *
 * Rendered automatically during route transitions and page hydration.
 * Features perfectly centered spinning gold rings, breathing brand crest, radial aura glow, and glowing gold progress bar.
 */
export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050403] overflow-hidden select-none px-4">
      {/* ── Central Gold Ambient Light Glow ───────────────────────────── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[500px] md:h-[500px] bg-gold/15 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      {/* ── Starfield Particle Backdrop ───────────────────────────────── */}
      <div className="absolute inset-0 stars-bg opacity-30 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full">
        {/* ── Outer Concentric Spinning Gold Rings + Logo Crest ────────── */}
        <div className="relative w-[200px] h-[200px] flex items-center justify-center mb-10 sm:mb-12">
          {/* Outer Slow Counter-Clockwise Rotating Dashed Gold Ring */}
          <div
            className="absolute inset-0 rounded-full border border-gold/30 border-dashed"
            style={{ animation: "spinCounterClockwise 12s linear infinite" }}
          />

          {/* Inner Clockwise Rotating Glowing Gold Accent Ring */}
          <div
            className="absolute inset-3 sm:inset-4 rounded-full border-2 border-transparent border-t-gold border-r-gold/50 shadow-[0_0_25px_rgba(200,160,80,0.35)]"
            style={{
              animation:
                "spinClockwise 3s cubic-bezier(0.4, 0, 0.2, 1) infinite",
            }}
          />

          {/* Floating Brand Logo inside the Rings */}
          <div className="relative w-32 h-auto p-2 transition-transform duration-700 hover:scale-105">
            <Image
              src="/logo.png"
              alt="Black Gold Farmhouse logo"
              width={200}
              height={200}
              className="w-full h-auto drop-shadow-[0_10px_25px_rgba(200,160,80,0.35)] object-contain"
            />
          </div>
        </div>

        {/* ── Brand Title & Animated Gold Loading Bar ──────────────────── */}
        <div className="flex flex-col items-center text-center w-full">
          <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-2 flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-gold animate-spin" />
            <span>Black Gold Farmhouse</span>
          </p>

          <p className="text-white/50 uppercase tracking-[0.25em] text-[10px] sm:text-xs mb-6 font-light">
            Preparing Your Bespoke Retreat...
          </p>

          {/* Animated Gold Progress Bar with Sweep Animation */}
          <div className="w-48 sm:w-56 h-[2px] bg-white/10 rounded-full overflow-hidden relative shadow-[0_0_10px_rgba(200,160,80,0.3)]">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-transparent via-gold to-transparent w-1/2 rounded-full"
              style={{
                animation:
                  "luxuryLoadingSweep 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Keyframe Animations ────────────────────────────────────────── */}
      <style>{`
        @keyframes spinClockwise {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes spinCounterClockwise {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes luxuryLoadingSweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(250%); }
        }
      `}</style>
    </div>
  );
}
