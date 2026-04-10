import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Exercise() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);

  const exercises = [
    {
      name: "Push Ups",
      category: "Chest",
      difficulty: "Beginner",
      calories: "120",
      duration: "10 min",
      sets: "3 Sets",
      image: "/exercises/pushups.jpg",
    },
    {
      name: "Squats",
      category: "Legs",
      difficulty: "Intermediate",
      calories: "180",
      duration: "15 min",
      sets: "4 Sets",
      image: "/exercises/squats.jpg",
    },
    {
      name: "Plank",
      category: "Core",
      difficulty: "Beginner",
      calories: "90",
      duration: "5 min",
      sets: "3 Sets",
      image: "/exercises/planks.jpg",
    },
    {
      name: "Pull Ups",
      category: "Back",
      difficulty: "Advanced",
      calories: "200",
      duration: "12 min",
      sets: "4 Sets",
      image: "/exercises/pullups.jpg",
    },
    {
      name: "Lunges",
      category: "Legs",
      difficulty: "Intermediate",
      calories: "150",
      duration: "12 min",
      sets: "3 Sets",
      image: "/exercises/lunges.jpg",
    },
    {
      name: "Shoulder Press",
      category: "Shoulders",
      difficulty: "Advanced",
      calories: "170",
      duration: "14 min",
      sets: "4 Sets",
      image: "/exercises/shoulderpress.jpg",
    },
  ];

  const categories = ["All", "Chest", "Back", "Legs", "Core", "Shoulders"];

  const filtered = exercises.filter((ex) => {
    const matchesSearch = ex.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || ex.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-black text-white min-h-screen overflow-hidden">
      <Navbar />

      {/* HERO */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#d9ff00]/10 blur-[140px] rounded-full" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <p className="text-[#d9ff00] uppercase tracking-[0.35em] text-xs mb-4">
            Elite Training Library
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold">
            Explore <span className="text-[#d9ff00]">Exercises</span>
          </h1>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Discover elite-level workouts tailored for strength, fat loss,
            mobility, and performance.
          </p>

          {/* HERO STATS */}
          <div className="mt-10 flex justify-center gap-10 flex-wrap">
            {[
              ["120+", "Exercises"],
              ["15+", "Programs"],
              ["10K+", "Athletes"],
            ].map(([num, label], i) => (
              <div key={i}>
                <p className="text-[#d9ff00] text-2xl font-bold">{num}</p>
                <p className="text-gray-500 text-xs uppercase">{label}</p>
              </div>
            ))}
          </div>

          {/* SEARCH */}
          <div className="mt-10 max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Search exercise..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#d9ff00]"
            />
          </div>
        </div>
      </section>

      {/* FEATURED BANNER */}
      <section className="px-6 md:px-16 pb-16">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden relative border border-white/10">
          <img
            src="/featured-workout.jpg"
            alt="featured"
            className="w-full h-[300px] object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-center px-10">
            <p className="text-[#d9ff00] uppercase text-sm tracking-[0.3em]">
              Featured Program
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mt-3">
              Ultimate Fat Loss Program
            </h2>
            <p className="text-gray-400 mt-3 max-w-lg">
              Burn calories, build lean muscle, and transform your physique with
              our elite 30-day program.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER CHIPS */}
      <section className="px-6 md:px-16 pb-12">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full border transition ${
                selectedCategory === cat
                  ? "bg-[#d9ff00] text-black border-[#d9ff00]"
                  : "border-white/10 bg-white/5 hover:border-[#d9ff00]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* GRID */}
      <section className="pb-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.slice(0, visibleCount).map((ex, i) => (
            <div
              key={i}
              className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(217,255,0,0.15)] transition duration-500"
            >
              <div className="relative h-[260px] overflow-hidden">
                <img
                  src={ex.image}
                  alt={ex.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 text-xs text-[#d9ff00]">
                  {ex.category}
                </div>

                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#d9ff00] text-black text-xs font-bold">
                  {ex.difficulty}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">{ex.name}</h3>

                <p className="text-gray-400 mt-2 text-sm">
                  Master proper form and elite technique.
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-[#d9ff00] font-bold">{ex.calories}</p>
                    <p className="text-xs text-gray-500">Calories</p>
                  </div>
                  <div>
                    <p className="text-[#d9ff00] font-bold">{ex.duration}</p>
                    <p className="text-xs text-gray-500">Duration</p>
                  </div>
                  <div>
                    <p className="text-[#d9ff00] font-bold">{ex.sets}</p>
                    <p className="text-xs text-gray-500">Sets</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* LOAD MORE */}
        {visibleCount < filtered.length && (
          <div className="text-center mt-14">
            <button
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className="px-8 py-3 rounded-full bg-[#d9ff00] text-black font-bold hover:scale-105 transition"
            >
              Load More
            </button>
          </div>
        )}

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No exercises found.
          </p>
        )}
      </section>

      {/* TRAINERS */}
      <section className="pb-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Recommended By <span className="text-[#d9ff00]">Elite Trainers</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((trainer) => (
              <div
                key={trainer}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center hover:shadow-[0_0_25px_rgba(217,255,0,0.15)] transition"
              >
                <img
                  src="/user1.png"
                  alt="trainer"
                  className="w-24 h-24 mx-auto rounded-full mb-5 border-2 border-[#d9ff00]/40"
                />
                <h3 className="text-xl font-bold">Trainer Name</h3>
                <p className="text-[#d9ff00] text-sm mt-1">Performance Coach</p>
                <p className="text-gray-400 text-sm mt-4">
                  Specialized in strength, hypertrophy, and fat loss coaching.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}