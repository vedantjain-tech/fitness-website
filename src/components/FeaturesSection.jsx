import StatsCard from "./StatsCard";

export default function FeaturesSection() {
  const features = [
    "Personalized Workout Plans",
    "Track Your Daily Progress",
    "Expert Trainer Guidance",
    "Nutrition & Diet Support",
  ];

  return (
    
    <section className="py-24 px-6 md:px-16 bg-black">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Build Your{" "}
            <span className="text-[#d9ff00]">Perfect Routine</span>
          </h2>

          <p className="mt-6 text-gray-400 max-w-md">
            Designed to help you stay consistent, focused, and achieve real results with a structured fitness journey.
          </p>

          {/* FEATURES LIST */}
          <div className="mt-8 space-y-4">
            {features.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#d9ff00] flex items-center justify-center text-black text-xs font-bold">
                  ✓
                </div>
                <p className="text-gray-300 text-sm md:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>


        {/* RIGHT IMAGE + CARD (GROUP HOVER) */}
        <div className="flex justify-center">
          
          {/* 🔥 GROUP WRAPPER */}
          <div className="relative group">

            {/* 🌟 GLOW BEHIND */}
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="w-[320px] h-[320px] bg-[#d9ff00] opacity-10 blur-[120px] rounded-full transition duration-500 group-hover:opacity-20"></div>
            </div>

            {/* 💎 IMAGE CARD */}
            <div className="
              relative z-10 p-[1px] rounded-2xl 
            
              transition duration-500 ease-out
              group-hover:scale-105
              group-hover:shadow-[0_0_50px_#d9ff00]
            ">

              <div className="bg-black/60 backdrop-blur-xl rounded-2xl p-2">
                
                {/* IMAGE */}
                <img
                  src="https://i.pinimg.com/736x/7f/86/ee/7f86ee0d19da38e1cd47b7ff7d65f43f.jpg"
                  alt="fitness"
                  className="rounded-xl w-72 md:w-96 object-cover"
                />

                {/* 🌊 OVERLAY */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

              </div>
            </div>

          <div className="absolute bottom-3 left-3 z-20
  px-3 py-2 rounded-xl
  bg-black/60 backdrop-blur-md border border-white/10
  flex items-center gap-2

  shadow-[0_0_20px_rgba(217,255,0,0.2)]
  transition duration-300
  group-hover:scale-105
">

  <span className="text-[#d9ff00] text-lg">💪</span>

  <div>
    <p className="text-[10px] text-gray-400 leading-none">Workouts</p>
    <p className="text-white text-sm font-bold leading-none">120+</p>
  </div>

</div>
           

          </div>

        </div>

      </div>
    </section>
  );
}