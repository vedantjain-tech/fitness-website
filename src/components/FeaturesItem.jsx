export default function FeaturesItem({ text }) {
  return (
    <div className="flex items-center gap-3">

      {/* ✔ TICK */}
      <div className="w-5 h-5 rounded-full bg-[#d9ff00] flex items-center justify-center text-black text-xs font-bold">
        ✓
      </div>

      {/* 📝 TEXT */}
      <p className="text-[#e5e7eb] text-sm md:text-base">
        {text}
      </p>

    </div>
  );
}