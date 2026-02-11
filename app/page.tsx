import Image from "next/image";

export default function Home() {
  return (
    <main className="fixed inset-0 w-full h-full overflow-hidden">
      {/* SVG Filter Definitions - larger grain */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="grainy">
            <feTurbulence
              // type="gradient"
              baseFrequency="0.50"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>

      {/* Background Layers */}
      <div className="fixed inset-0 w-full h-full">
        {/* Layer 1-3: Triple black base */}
        {/* <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 bg-black" /> */}

        {/* Top-down gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #2a4a66 0%, #152535 30%, #080c14 70%, #02111d 100%)",
            opacity: 0.75,
          }}
        />

        {/* Main light source - top center */}
        {/* <div
          className="absolute w-[75%] h-[55%] left-[12.5%] -top-[15%] bg-[#071d34] rounded-full"
          style={{
            filter: "blur(90px)",
            opacity: 0.55,
          }}
        /> */}

        {/* Secondary blue light layer */}
        {/* <div
          className="absolute w-[50%] h-[40%] left-[25%] top-[0%] bg-[#21303c] rounded-full"
          style={{
            filter: "blur(70px)",
            opacity: 0.3,
          }}
        /> */}

        {/* Small white highlight circle - top center */}
        <div
          className="absolute w-[15%] h-[35%] left-[42%] top-[-25%] bg-[#7f96ae] rounded-full"
          style={{
            filter: "blur(35px)",
            opacity: 0.35,
          }}
        />

        {/* PROMINENT light at bottom left - same as top */}
        <div
          className="absolute w-[25%] h-[55%] left-[-5%] bottom-[-35%] bg-[#5f8ebd] rounded-full border border-red-500"
          style={{
            filter: "blur(90px)",
            opacity: 0.95,
          }}
        />

        {/* Secondary bottom left light */}
        <div
          className="absolute w-[50%] h-[40%] left-[5%] bottom-[-5%] bg-[#02111d] rounded-full"
          style={{
            filter: "blur(70px)",
            opacity: 0.3,
          }}
        />

        {/* Small white highlight - bottom left */}
        {/* <div
          className="absolute w-[12%] h-[10%] left-[8%] bottom-[8%] bg-[#dde5ed] rounded-full"
          style={{
            filter: "blur(35px)",
            opacity: 0.35,
          }}
        /> */}

        {/* Midtone area - center fading down */}
        <div
          className="absolute w-[45%] h-[30%] left-[27.5%] top-[35%] bg-[#2a3d52] rounded-full"
          style={{
            filter: "blur(75px)",
            opacity: 0.12,
          }}
        />

        {/* Light circle southeast of center */}
        <div
          className="absolute w-[20%] h-[40%] left-[55%] top-[45%] bg-[#4a6a8a] rounded-full"
          style={{
            filter: "blur(65px)",
            opacity: 0.35,
          }}
        />

        {/* BLACK AREAS - Deep blacks */}
        {/* Top left dark patch */}
        <div
          className="absolute w-[25%] h-[50%] left-[-15%] top-[-10%] bg-black"
          style={{
            filter: "blur(80px)",
            opacity: 1,
          }}
        />

        {/* Right side semicircle dark */}
        <div
          className="absolute w-[25%] h-[75%] right-[-20%] top-[20%] bg-black"
          style={{
            filter: "blur(75px)",
            opacity: 1,
          }}
        />

        {/* Southwest to center circle extending to bottom */}
        {/* <div
          className="absolute w-[40%] h-[55%] left-[12%] bottom-[-10%] bg-black"
          style={{
            filter: "blur(85px)",
            opacity: 1,
          }}
        /> */}

        {/* Extra black layer for deep blacks */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 10% 15%, black 0%, transparent 45%), radial-gradient(ellipse at 98% 45%, black 0%, transparent 35%), radial-gradient(ellipse at 25% 100%, black 0%, transparent 50%)",
            opacity: 0.9,
          }}
        />

        {/* Additional solid black overlays */}
        {/* <div
          className="absolute w-[30%] h-[30%] left-[-5%] top-[-5%] bg-black"
          style={{ filter: "blur(40px)", opacity: 1 }}
        />
        <div
          className="absolute w-[20%] h-[40%] right-[0%] top-[20%] bg-black"
          style={{ filter: "blur(50px)", opacity: 1 }}
        /> */}

        {/* Grain Overlay - Minimal in deep blacks */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundColor: "#909090",
            filter: "url(#grainy)",
            maskImage:
              "radial-gradient(ellipse at 50% 25%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.15) 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 50% 25%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.15) 100%)",
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 25%, transparent 0%, transparent 25%, rgba(0,0,0,0.6) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex justify-center pointer-events-none select-none pt-20 sm:pt-10 px-10">
        <div className="flex flex-col items-center px-6 mt-16">
          <div>
            <Image
              src="/logo.png"
              alt="Lightweight Logo"
              width={150}
              height={150}
              className="mx-auto opacity-77 sm:w-45 sm:h-45"
            />
          </div>

          <h1 className="font-serif italic text-5xl md:text-8xl lg:text-9xl text-white/77 font-bold leading-none mt-2">
            lightweight
          </h1>

          <p className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/50 font-light tracking-wide mt-12 sm:mt-16 text-center">
            we build data-driven systems that run companies
          </p>

          <a
            href="mailto:hello@lightweight.systems"
            className="inline-flex items-center justify-center pointer-events-auto font-sans text-sm sm:text-xl mt-16 sm:mt-24 px-12 py-4 rounded-full text-white/80 tracking-wide border border-white/30 bg-blue-950/5 hover:bg-white/5 transition-colors duration-300"
            style={{
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          >
            schedule a call
          </a>
        </div>
      </div>
    </main>
  );
}
