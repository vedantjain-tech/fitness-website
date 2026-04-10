import { useRef } from "react";

export default function StatsCard({ icon, label, value }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // 🔥 smoother & less aggressive tilt
    const rotateX = -(y - centerY) / 20;
    const rotateY = (x - centerX) / 20;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.04)
    `;
  };

  const reset = () => {
    const card = cardRef.current;
    card.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      className="
        group relative w-32 p-[1px] rounded-2xl
        bg-gradient-to-br from-[#d9ff00]/40 via-white/10 to-transparent

        transition-transform duration-300 ease-out
        will-change-transform

        shadow-[0_0_30px_rgba(217,255,0,0.15)]
        hover:shadow-[0_0_60px_#d9ff00]
      "
    >
      {/* INNER */}
      <div className="relative bg-black/60 backdrop-blur-xl rounded-2xl p-4 text-center border border-white/10">

        {/* ✨ moving light effect */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300
          bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_70%)]">
        </div>

        {/* ICON */}
        <div className="text-2xl mb-2 text-[#d9ff00] drop-shadow-[0_0_12px_#d9ff00]">
          {icon}
        </div>

        {/* LABEL */}
        <p className="text-xs text-gray-400 uppercase tracking-wide">
          {label}
        </p>

        {/* VALUE */}
        <h3 className="font-bold text-white text-lg">
          {value}
        </h3>
      </div>
    </div>
  );
}