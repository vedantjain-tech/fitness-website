import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";
import ServiceCard from "../components/ServiceCard";

export default function Services() {
  const services = [
    {
      icon: "🏋️",
      title: "Strength Training",
      desc: "Build muscle and increase strength.",
      image: "/services/strenght.jpg",
    },
    {
      icon: "🔥",
      title: "Fat Loss",
      desc: "Burn fat efficiently.",
      image: "/services/fatloss.jpg",
    },
    {
      icon: "🧘",
      title: "Yoga",
      desc: "Improve flexibility.",
      image: "/services/yoga.jpg",
    },
    {
      icon: "🥗",
      title: "Nutrition",
      desc: "Personalized meal plans.",
      image: "/services/food.jpg",
    },
    {
      icon: "🎯",
      title: "Coaching",
      desc: "Expert guidance.",
      image: "/services/coaching.jpg",
    },
    {
      icon: "📊",
      title: "Tracking",
      desc: "Monitor your progress.",
      image: "/services/tracking.jpg",
    },
  ];

  return (
    <div className="bg-black text-white overflow-hidden">
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative pt-32 pb-24 px-6 md:px-16 overflow-hidden">

        {/* Background Image */}
        {/* <div className="absolute inset-0 -z-30">
          <img
            src="/images.png"
            alt="Fitness Hero"
            className="w-full h-full object-cover opacity-10 scale-110 blur-[2px]"
          />
        </div> */}

        {/* Dark Overlay */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-b from-black/80 via-black/90 to-black" />

        {/* Ambient Glow */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#d9ff00] opacity-10 blur-[150px] rounded-full -z-10" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>
            <p className="text-[#d9ff00] uppercase tracking-[0.3em] text-sm mb-4">
              Elite Training Programs
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Transform With
              <span className="block text-[#d9ff00]">
                Premium Coaching
              </span>
            </h1>

            <p className="mt-6 text-gray-400 max-w-xl text-base md:text-lg leading-relaxed">
              World-class fitness services engineered to help you build strength,
              lose fat, improve flexibility, and unlock elite performance.
            </p>

            {/* Stats */}
            <div className="mt-10 flex gap-10 flex-wrap">
              {[
                ["25+", "Programs"],
                ["12k+", "Members"],
                ["95%", "Success Rate"],
              ].map(([num, label], i) => (
                <div key={i}>
                  <p className="text-[#d9ff00] text-2xl md:text-3xl font-bold">
                    {num}
                  </p>
                  <p className="text-gray-500 text-xs uppercase tracking-wider">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button>Explore Programs</Button>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative flex justify-center">

            {/* Glow Behind Trainer */}
            <div className="absolute w-[350px] h-[350px] bg-[#d9ff00] opacity-10 blur-[120px] rounded-full" />

            <div className="relative group">

              {/* Trainer Image */}
              <img
                src="/db.png"
                alt="Trainer"
                className="
                  relative z-20
                  w-[420px] md:w-[520px]
                  object-contain
                  rounded-3xl
                  transition duration-500 ease-out
                  group-hover:scale-105
                  drop-shadow-[0_0_40px_rgba(217,255,0,0.15)]
                "
              />

              {/* Floating Card 1 */}
              <div className="
                absolute top-10 -left-8 z-30
                bg-black/70 backdrop-blur-xl
                border border-white/10
                rounded-2xl px-5 py-4
                shadow-[0_0_25px_rgba(217,255,0,0.15)]
              ">
                <p className="text-[#d9ff00] text-xl font-bold">120+</p>
                <p className="text-gray-400 text-xs">Workout Plans</p>
              </div>

              {/* Floating Card 2 */}
              <div className="
                absolute bottom-12 -right-8 z-30
                bg-black/70 backdrop-blur-xl
                border border-white/10
                rounded-2xl px-5 py-4
                shadow-[0_0_25px_rgba(217,255,0,0.15)]
              ">
                <p className="text-[#d9ff00] text-xl font-bold">24/7</p>
                <p className="text-gray-400 text-xs">Coach Support</p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}
      <section className="pb-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, i) => (
            <ServiceCard
              key={i}
              icon={item.icon}
              title={item.title}
              desc={item.desc}
              image={item.image}
            />
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative py-28 px-6 md:px-16 overflow-hidden">

  {/* Background Glow */}
  <div className="absolute inset-0 flex justify-center -z-10">
    <div className="w-[600px] h-[300px] bg-[#d9ff00] opacity-10 blur-[140px] rounded-full"></div>
  </div>

  <div className="max-w-5xl mx-auto">

    {/* Gradient Border Wrapper */}
    <div className="
      p-[1px] rounded-3xl
      bg-gradient-to-br from-[#d9ff00]/40 via-white/10 to-transparent
    ">

      {/* Inner Glass Card */}
      <div className="
        rounded-3xl
        bg-black/60 backdrop-blur-xl
        border border-white/10
        px-8 md:px-16 py-14
        text-center
      ">

        {/* Badge */}
        <div className="
          inline-flex items-center gap-2
          px-4 py-2 rounded-full
          bg-[#d9ff00]/10
          border border-[#d9ff00]/20
          text-[#d9ff00] text-xs uppercase tracking-[0.25em]
        ">
          Start Your Journey Today
        </div>

        {/* Heading */}
        <h2 className="mt-6 text-4xl md:text-6xl font-bold leading-tight">
          Ready to
          <span className="block text-[#d9ff00]">
            Transform Your Body?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="mt-5 text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
          Join thousands building elite physiques through structured programs,
          expert coaching, and relentless consistency.
        </p>

        {/* Trust Row */}
        <div className="mt-8 flex justify-center gap-8 flex-wrap text-sm text-gray-500">
          <span>✔ 12,000+ Active Members</span>
          <span>✔ Expert Coaching</span>
          <span>✔ Personalized Programs</span>
        </div>

        {/* Button */}
        <div className="mt-10">
          <Button>Get Started Now</Button>
        </div>

      </div>
    </div>
  </div>
</section>

      <Footer />
    </div>
  );
}