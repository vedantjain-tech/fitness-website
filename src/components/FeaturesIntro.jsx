import SectionTitle from "./SectionTitle";
import FeaturesItem from "./FeaturesItem";

export default function FeaturesIntro() {
  const features = [
    "Personalized Workouts",
    "Progress Analytics",
    "24/7 Coach Access",
    "Nutrition Plans",
    "Community Challenges",
    "Recovery Tracking",
  ];

  return (
    <section className="relative py-24 px-6 md:px-16 bg-black overflow-hidden">

      {/* 🌊 BACKGROUND RADIAL GLOW */}
      <div className="absolute inset-0 -z-10 
        bg-[radial-gradient(circle_at_50%_20%,rgba(217,255,0,0.08),transparent_60%)]">
      </div>

      {/* 🔥 AMBIENT BIG GLOW */}
      <div className="absolute inset-0 flex justify-center -z-10">
        <div className="w-[700px] h-[400px] bg-[#d9ff00] opacity-10 blur-[140px] rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <SectionTitle
          title="Unlock"
          highlight="Elite Performance"
          subtitle="Proprietary methodology used by champions. Engineered for peak human potential."
        />

        {/* 💎 GLASS CARD */}
        <div className="mt-14 relative">

          {/* gradient border */}
          <div className="
            p-[1px] rounded-3xl
            bg-gradient-to-br from-[#d9ff00]/30 via-white/10 to-transparent
          ">

            {/* inner card */}
            <div className="
              bg-black/60 backdrop-blur-xl
              rounded-3xl px-8 md:px-12 py-10
              border border-white/10
              grid md:grid-cols-2 gap-10 items-center
            ">

              {/* LEFT FEATURES */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                {features.map((item, index) => (
                  <div
                    key={index}
                    className="opacity-0 animate-[fadeUp_0.6s_ease_forwards]"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <FeaturesItem text={item} />
                  </div>
                ))}

              </div>

              {/* RIGHT IMAGE */}
              <div className="flex justify-center">
                
                <div className="relative group">

                  {/* glow behind image */}
                  <div className="absolute inset-0 flex justify-center items-center">
                    <div className="
                      w-[260px] h-[260px]
                      bg-[#d9ff00] opacity-10 blur-[100px]
                      rounded-full
                      transition duration-500
                      group-hover:opacity-20
                    "></div>
                  </div>

                  {/* image */}
                  <img
                    src="https://i.pinimg.com/736x/58/9e/9f/589e9f67cbfb12ad1060bb00a9669bd5.jpg"
                    alt="fitness"
                    className="
                      relative z-10 rounded-2xl
                      w-72 h-65 md:w-[350px] object-cover
                      transition duration-500 ease-out
                      group-hover:scale-105
                      group-hover:shadow-[0_0_40px_#d9ff00]
                    "
                  />

                </div>

              </div>

            </div>
          </div>

          {/* ✨ BONUS GLOW DIVIDER */}
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#d9ff00]/40 to-transparent my-10"></div>

        </div>

      </div>
    </section>
  );
}