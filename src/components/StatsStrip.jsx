export default function StatsStrip() {
  return (
    <section className="py-1 bg-black">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#d9ff00]/40 to-transparent mb-8"></div>
      <div className="max-w-5xl mx-auto flex justify-center gap-10 text-center">

        <div>
          <p className="text-[#d9ff00] text-2xl font-bold">120+</p>
          <p className="text-gray-400 text-xs">Workouts</p>
        </div>

        <div>
          <p className="text-[#d9ff00] text-2xl font-bold">10k+</p>
          <p className="text-gray-400 text-xs">Users</p>
        </div>

        <div>
          <p className="text-[#d9ff00] text-2xl font-bold">95%</p>
          <p className="text-gray-400 text-xs">Success</p>
        </div>

      </div>
    </section>
  );
}