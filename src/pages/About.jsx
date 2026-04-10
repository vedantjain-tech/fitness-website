
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion, useScroll, useSpring } from "framer-motion";
import ParticlesBg from "../components/ParticlesBg";

export default function About() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <div className="bg-black text-white overflow-hidden">
      {/* Scroll Progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-lime-400 origin-left z-[999]"
      />

      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-85"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-lime-400/10 blur-[140px] rounded-full" />

        <div className="relative z-20 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-400/10 border border-lime-400/20 text-lime-400 text-xs uppercase tracking-[0.25em] backdrop-blur-xl">
            Elite Transformation System
          </div>

          <h1 className="mt-6 text-5xl md:text-8xl font-extrabold tracking-tight leading-[0.95]">
            <span className="block">Train Hard.</span>
            <span className="block text-lime-400">Become Unstoppable.</span>
          </h1>

          <p className="mt-6 text-white/70 max-w-2xl mx-auto text-sm md:text-lg leading-relaxed">
            Built for those who demand more from themselves.
            Elite coaching, proven systems, and relentless progression.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 rounded-full bg-lime-400 text-black font-semibold hover:scale-105 transition shadow-[0_0_25px_rgba(163,230,53,0.4)]">
              Start Training
            </button>

            <button className="px-8 py-4 rounded-full border border-white/15 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition">
              Watch Story
            </button>
          </div>

          <div className="mt-12 flex justify-center gap-10 flex-wrap">
            {[
              ["12K+", "Athletes"],
              ["25+", "Programs"],
              ["95%", "Success Rate"],
            ].map(([num, label], i) => (
              <div key={i} className="text-center">
                <p className="text-lime-400 text-2xl font-bold">{num}</p>
                <p className="text-white/40 text-xs uppercase tracking-wider">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:block absolute left-16 top-1/2 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 shadow-[0_0_20px_rgba(163,230,53,0.15)]">
          <p className="text-lime-400 text-xl font-bold">120+</p>
          <p className="text-white/50 text-xs">Workout Systems</p>
        </div>

        <div className="hidden lg:block absolute right-16 top-1/2 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 shadow-[0_0_20px_rgba(163,230,53,0.15)]">
          <p className="text-lime-400 text-xl font-bold">24/7</p>
          <p className="text-white/50 text-xs">Coach Support</p>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-white/40 text-xs tracking-[0.25em] uppercase mb-2">
            Scroll
          </span>
          <div className="w-[2px] h-10 bg-gradient-to-b from-lime-400 to-transparent" />
        </div>
      </section>

      {/* STORY */}
      <section className="relative py-32 text-center overflow-hidden">
        <ParticlesBg />
        <div className="absolute inset-0 bg-lime-400/10 blur-[160px]" />

        <p className="relative z-10 text-lime-400 uppercase tracking-[0.35em] text-xs mb-4">
          Our Philosophy
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative z-10 text-5xl md:text-7xl font-extrabold tracking-tight"
        >
          Sculpt Your <span className="text-lime-400">Story</span>
        </motion.h1>

        <p className="mt-6 text-white/70 max-w-2xl mx-auto relative z-10 text-lg">
          Push beyond limits. Build strength. Become unstoppable.
        </p>
      </section>

      {/* FEATURE IMAGE */}
  <section className="py-24 max-w-7xl mx-auto px-6 md:px-16">
  <motion.div
    initial={{ scale: 1.08, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
    className="relative group"
  >

    {/* AMBIENT GLOW */}
    <div className="absolute inset-0 bg-lime-400/10 blur-[140px] rounded-[40px]" />

    {/* GRADIENT FRAME */}
    <div className="
      relative p-[1px] rounded-[32px]
      bg-gradient-to-br from-lime-400/30 via-white/10 to-transparent
    ">

      {/* IMAGE WRAPPER */}
      <div className="relative overflow-hidden rounded-[32px] bg-black">

        {/* IMAGE */}
        <img
          src="/gym.jpg"
          alt="gym"
          className="
            w-full h-[500px] object-cover
            grayscale group-hover:grayscale-0
            group-hover:scale-105
            transition duration-700
          "
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        {/* BOTTOM CONTENT OVERLAY */}
        <div className="absolute bottom-8 left-8 z-20">
          <p className="text-lime-400 text-sm uppercase tracking-[0.25em]">
            Elite Facility
          </p>

          <h3 className="text-3xl md:text-4xl font-bold mt-2">
            Built For <span className="text-lime-400">Champions</span>
          </h3>

          <p className="text-white/60 mt-2 max-w-md text-sm">
            Premium machines, advanced recovery tools, and an elite training environment.
          </p>
        </div>

      </div>
    </div>

    {/* FLOATING BADGE LEFT */}
    <div className="
      absolute top-8 left-8 z-30
      bg-black/60 backdrop-blur-xl
      border border-white/10
      rounded-2xl px-5 py-4
      shadow-[0_0_25px_rgba(163,230,53,0.2)]
    ">
      <p className="text-lime-400 text-xl font-bold">50+</p>
      <p className="text-white/50 text-xs">Machines</p>
    </div>

    {/* FLOATING BADGE RIGHT */}
    <div className="
      absolute bottom-8 right-8 z-30
      bg-black/60 backdrop-blur-xl
      border border-white/10
      rounded-2xl px-5 py-4
      shadow-[0_0_25px_rgba(163,230,53,0.2)]
    ">
      <p className="text-lime-400 text-xl font-bold">24/7</p>
      <p className="text-white/50 text-xs">Access</p>
    </div>

    {/* CORNER ACCENTS */}
    <div className="absolute top-6 right-6 w-16 h-16 border-t border-r border-lime-400/30 rounded-tr-2xl" />
    <div className="absolute bottom-6 left-6 w-16 h-16 border-b border-l border-lime-400/30 rounded-bl-2xl" />

  </motion.div>
</section>

      {/* WHY CHOOSE US */}
      <section className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">
          Why Choose <span className="text-lime-400">Us</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
          {[
            "Certified Trainers",
            "Modern Equipment",
            "Personal Plans",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, scale: 1.03 }}
              className="p-8 rounded-3xl border border-white/10 bg-black/60 backdrop-blur-xl"
            >
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-bold">{item}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TRAINERS */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">
          Meet Our <span className="text-lime-400">Trainers</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[1, 2, 3].map((t) => (
            <motion.div
              key={t}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-black/60 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
            >
              <img
                src="/user1.png"
                alt="trainer"
                className="w-28 h-28 mx-auto rounded-full mb-5 border-2 border-lime-400/40 object-cover"
              />

              <h3 className="font-bold text-xl">Trainer Name</h3>
              <p className="text-lime-400 text-sm mt-1">Strength Coach</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-lime-400/10 blur-[180px]" />

        <div className="relative max-w-5xl mx-auto text-center p-[1px] rounded-3xl bg-gradient-to-br from-lime-400/30 via-white/10 to-transparent">
          <div className="rounded-3xl bg-black/70 backdrop-blur-xl border border-white/10 px-10 py-16">
            <h2 className="text-4xl md:text-6xl font-bold">
              Become <span className="text-lime-400">Unstoppable</span>
            </h2>

            <p className="text-white/60 mt-5 max-w-xl mx-auto">
              Your transformation starts today.
            </p>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 px-10 py-4 rounded-full bg-lime-400 text-black font-bold"
            >
              Start Your Journey
            </motion.button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

