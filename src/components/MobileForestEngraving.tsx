import Image from "next/image";

export function MobileForestEngraving() {
  return (
    <div
      aria-hidden="true"
      className="lg:hidden pointer-events-none select-none absolute inset-x-0 bottom-0 top-[calc(56.25vw+4rem)] z-0 overflow-hidden"
    >
      {/* Subtle 3% handmade paper texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(#536B45 0.8px, transparent 0), radial-gradient(#758962 0.8px, transparent 0)",
          backgroundSize: "22px 22px, 34px 34px",
          backgroundPosition: "0 0, 11px 11px",
        }}
      />

      {/* Distant Forest Silhouettes & Woodland Horizon (8-15% opacity) */}
      <svg
        viewBox="0 0 390 240"
        preserveAspectRatio="none"
        className="absolute top-[190px] inset-x-0 w-full h-44 opacity-[0.13]"
        fill="none"
      >
        <path
          d="M0,170 Q45,135 95,154 T195,142 T295,156 T390,138 L390,240 L0,240 Z"
          fill="#8A9D74"
        />
        <path
          d="M0,190 Q60,162 125,176 T250,166 T390,180 L390,240 L0,240 Z"
          fill="#758962"
          opacity="0.7"
        />
      </svg>

      {/* Upper-Left Botanical Sal Branch (35-50% opacity, gentle sway) */}
      <div
        className="absolute -top-4 -left-10 w-48 sm:w-56 h-56 sm:h-64 opacity-[0.44] animate-leaf-sway"
        style={{ animationDuration: "11s" }}
      >
        <Image
          src="/assets/botanical/sal-branch-sage.png"
          alt=""
          fill
          sizes="224px"
          className="object-contain rotate-[115deg]"
        />
      </div>

      {/* Upper-Right Botanical Sal Branch (35-50% opacity, gentle sway) */}
      <div
        className="absolute -top-2 -right-10 w-48 sm:w-56 h-56 sm:h-64 opacity-[0.42] animate-leaf-sway"
        style={{ animationDuration: "13s", transformOrigin: "top right" }}
      >
        <Image
          src="/assets/botanical/sal-branch-sage.png"
          alt=""
          fill
          sizes="224px"
          className="object-contain -rotate-[120deg] scale-x-[-1]"
        />
      </div>

      {/* Stationary Hand-Drawn Asian Elephant (40-55% opacity, lower-left beside CTA) */}
      <div className="absolute left-3 sm:left-6 top-[224px] sm:top-[246px] w-20 sm:w-24 h-14 sm:h-16 opacity-[0.48]">
        <Image
          src="/assets/wildlife/sage-elephant.png"
          alt=""
          fill
          sizes="96px"
          className="object-contain"
        />
      </div>

      {/* Delicate Ground Grass & Woodland Vegetation (20-30% opacity) */}
      <svg
        viewBox="0 0 390 120"
        preserveAspectRatio="none"
        className="absolute top-[258px] sm:top-[276px] inset-x-0 w-full h-24 opacity-[0.26]"
        fill="none"
      >
        <g stroke="#536B45" strokeWidth="1" strokeLinecap="round">
          <path d="M10,72 Q16,52 24,44 M18,72 Q26,56 36,50 M28,72 Q36,58 44,54" />
          <path d="M56,74 Q62,60 68,54 M64,74 Q72,62 78,58" stroke="#758962" />
          <path d="M312,72 Q320,54 330,46 M324,72 Q334,56 346,50 M338,72 Q348,54 360,44 M352,72 Q364,56 376,52" />
        </g>
      </svg>
    </div>
  );
}
