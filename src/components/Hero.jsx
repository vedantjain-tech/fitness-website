import Button from "./Button";
import StatsCard from "./StatsCard";

export default function Hero() {
  return (
    <section className="relative h-screen bg-black overflow-hidden">

      {/* ================= BACKGROUND ================= */}

      {/* BG IMAGE */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://i.pinimg.com/webp/1200x/e2/33/d9/e233d9c1312cde392515e69a4e5c1502.webp"   // make sure this is correct image
          alt="gym background"
          className="w-full h-full object-cover object-center opacity-80"
        />
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/80 z-10"></div>

      {/* SUBTLE NEON GLOW */}
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_40%,rgba(217,255,0,0.06),transparent_60%)]"></div>


      {/* ================= MOBILE ================= */}
      <div className="md:hidden flex flex-col items-center text-center px-6 pt-28 relative z-30">

        <h1 className="font-bold leading-[1.1] tracking-tight text-[28px]">
          <span className="text-[#d9ff00]">Sculpt</span>{" "}
          <span className="text-gray-500">Your</span>{" "}
          <span className="text-[#d9ff00]">Body,</span>
          <br />
          <span className="text-[#d9ff00]">Elevate</span>{" "}
          <span className="text-gray-500">Your</span>{" "}
          <span className="text-[#d9ff00]">Spirit</span>
        </h1>

        <img
          src="/hero.png"
          alt="fitness"
          className="w-56 mt-6"
        />

        <div className="mt-6">
          <Button>Let's Start →</Button>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex -space-x-3">
            <img src="https://randomuser.me/api/portraits/men/1.jpg" className="w-8 h-8 rounded-full border-2 border-black" />
            <img src="https://randomuser.me/api/portraits/women/2.jpg" className="w-8 h-8 rounded-full border-2 border-black" />
            <img src="https://randomuser.me/api/portraits/men/3.jpg" className="w-8 h-8 rounded-full border-2 border-black" />
          </div>
          <p className="text-xs text-gray-400">
            <span className="text-white font-semibold">12k+</span> Happy Spirits
          </p>
        </div>

      </div>


      {/* ================= DESKTOP ================= */}
    <div className="hidden md:flex items-center justify-center h-full relative z-20">

        {/* BACK TEXT */}
        <div className="absolute top-[90px] left-[110px] z-10 select-none">
          <h1 className="font-bold leading-[1.02] tracking-tight text-[6vw] text-white/10">
            Sculpt Your Body,
            <br />
            Elevate Your Spirit
          </h1>
        </div>

        {/* FRONT TEXT */}
        <div className="absolute top-[90px] left-[100px] z-30 pointer-events-none">
          <h1 className="font-bold leading-[1.02] tracking-tight text-[6vw]">

            <span className="text-[#d9ff00]">Sculpt</span>{" "}
            <span className="text-gray-500">Your</span>{" "}
            <span className="text-[#d9ff00]">Body,</span>

            <br />

            <span className="text-[#d9ff00]">Elevate</span>{" "}
            <span className="text-gray-500">Your</span>{" "}
            <span className="text-[#d9ff00]">Spirit</span>

          </h1>
        </div>

        {/* HERO IMAGE */}
        <div className="absolute inset-0 flex justify-center items-end z-20 pointer-events-none">
          <img
            src="/hero.png"
            alt="fitness"
            className="w-[650px] lg:w-[800px] object-contain translate-y-[50px]"
          />
        </div>

        {/* CENTER GLOW */}
        <div className="absolute top-[55%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#d9ff00] opacity-10 blur-[120px] rounded-full z-10"></div>


        {/* FLOATING CARDS (LOWERED PROPERLY) */}
        <div className="z-20">

          <div className="absolute left-[23%] top-[40%] rotate-[-12deg]">
            <StatsCard label="Hours" value="1.5" icon="⏱️" />
          </div>

          <div className="absolute right-[23%] top-[40%] rotate-[12deg]">
            <StatsCard label="Poses" value="20" icon="🏃" />
          </div>

          <div className="absolute left-[23%] bottom-[10%] rotate-[-12deg]">
            <StatsCard label="Kcal" value="550" icon="🔥" />
          </div>

          <div className="absolute right-[23%] bottom-[10%] rotate-[10deg]">
            <StatsCard label="Sets" value="5" icon="🏋️" />
          </div>

        </div>


        {/* CTA */}
        <div className="absolute bottom-24 right-16 z-30">
          <Button>Let's Start →</Button>
        </div>

        {/* USERS */}
        <div className="absolute bottom-16 left-16 flex items-center gap-3 z-30">
          <div className="flex -space-x-3">
            <img src="https://randomuser.me/api/portraits/men/1.jpg" className="w-10 h-10 rounded-full border-2 border-black" />
            <img src="https://randomuser.me/api/portraits/women/2.jpg" className="w-10 h-10 rounded-full border-2 border-black" />
            <img src="https://randomuser.me/api/portraits/men/3.jpg" className="w-10 h-10 rounded-full border-2 border-black" />
          </div>
          <p className="text-sm text-gray-400">
            <span className="text-white font-semibold text-lg">12k+</span> Happy Spirits
          </p>
        </div>

        {/* SIDE TEXT */}
        <div className="hidden lg:block absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 text-gray-500 tracking-[0.4em] text-xs">
          PREV
        </div>

        <div className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-gray-500 tracking-[0.4em] text-xs">
          NEXT
        </div>

      </div>
    </section>
  );
}