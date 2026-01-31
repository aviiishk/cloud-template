import { Link } from "react-router-dom";
import data from "../data/data.json";
import { Users, Calendar, FileText, Rocket } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { useCountUp } from "../hooks/useCountUp";

const Home = () => {
  const {
    hero,
    impactProcess,
    partners,
    initiatives,
    stats,
    whyChoose,
    testimonials,
  } = data.home;

  const statIcons = [Users, Calendar, FileText, Rocket];

  const [heroRef, heroVisible] = useReveal();
  const [impactRef, impactVisible] = useReveal();
  const [initiativesRef, initiativesVisible] = useReveal();
  const [whyRef, whyVisible] = useReveal();
  const [testRef, testVisible] = useReveal();

  return (
    <main className="grow overflow-hidden">
      {/* ================= HERO ================= */}
      <section
        className="relative text-white bg-cover bg-center"
        style={{ backgroundImage: `url(${hero["bg-img"]})` }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-40 items-center">
          <div
            ref={heroRef}
            className={`transition-all duration-700 ${
              heroVisible ? "fade-up" : "fade-hidden"
            }`}
          >
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight whitespace-pre-line">
              {hero.title}
            </h1>

            <p className="text-gray-300 mt-4 max-w-md text-sm">
              {hero.subtitle}
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex bg-white text-black px-6 py-3 rounded-md text-sm font-medium hover:bg-gray-200 transition"
            >
              {hero.primaryButton}
            </Link>
          </div>

          <div
            className={`transition-all duration-700 delay-150 ${
              heroVisible ? "fade-up" : "fade-hidden"
            }`}
          >
            <img
              src={hero.image}
              alt="Hero"
              className="rounded-lg w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ================= IMPACT ================= */}
      <section className="py-20">
        <div
          ref={impactRef}
          className={`max-w-7xl mx-auto px-6 text-center transition-all duration-700 ${
            impactVisible ? "fade-up" : "fade-hidden"
          }`}
        >
          <h2 className="text-2xl font-bold">{impactProcess.title}</h2>
          <p className="text-gray-600 text-sm mt-3 max-w-xl mx-auto">
            {impactProcess.subtitle}
          </p>

          <div className="grid md:grid-cols-3 gap-12 mt-16 text-left">
            {impactProcess.steps.map((item, idx) => (
              <div
                key={idx}
                style={{ transitionDelay: `${idx * 120}ms` }}
                className={`transition-all duration-700 ${
                  impactVisible ? "fade-up" : "fade-hidden"
                } hover:-translate-y-1`}
              >
                <span className="text-7xl font-bold text-gray-200">
                  {item.step}
                </span>
                <h3 className="font-bold mt-4 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PARTNERS ================= */}
      <section className="relative bg-gray-50 py-12 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          {/* Marquee container */}
          <div
            className="
        relative
        h-20
        flex items-center
        overflow-hidden
        mask-fade
      "
          >
            <div
              className="
          flex gap-16 w-max items-center
          animate-logo-marquee
          motion-reduce:animate-none
        "
            >
              {[...partners.logos, ...partners.logos].map((logo, idx) => (
                <div key={idx} className="min-w-40 flex justify-center">
                  <img
                    src={logo.src}
                    alt={logo.name}
                    loading="lazy"
                    className="
                h-10
                object-contain
                opacity-60 grayscale
                transition-all duration-300
                hover:opacity-100 hover:grayscale-0
              "
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= INITIATIVES ================= */}
      <section className="py-24">
        <div
          ref={initiativesRef}
          className={`max-w-6xl mx-auto px-6 text-center transition-all duration-700 ${
            initiativesVisible ? "fade-up" : "fade-hidden"
          }`}
        >
          <h2 className="text-2xl font-semibold">{initiatives.title}</h2>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {initiatives.items.map((item, idx) => (
              <div
                key={idx}
                style={{ transitionDelay: `${idx * 120}ms` }}
                className={`bg-white border rounded-xl p-6 text-left transition-all duration-300 ${
                  initiativesVisible ? "fade-up" : "fade-hidden"
                } hover:-translate-y-2 hover:shadow-xl`}
              >
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE ================= */}
      <section className="py-24 bg-gray-50">
        <div
          ref={whyRef}
          className={`max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center transition-all duration-700 ${
            whyVisible ? "fade-up" : "fade-hidden"
          }`}
        >
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-2">
              {stats.map((item, idx) => {
                const Icon = statIcons[idx];

                // extract number safely (supports "500+", "12 Years", etc.)
                const numericValue = parseInt(
                  item.value.replace(/\D/g, ""),
                  10,
                );

                const count = useCountUp({
                  start: 0,
                  end: numericValue,
                  duration: 1600,
                  enabled: whyVisible, // starts ONLY when section is visible
                });

                return (
                  <div
                    key={idx}
                    className={`
            flex flex-col items-center justify-center
            px-6 py-10 text-center
            transition-all duration-300
            hover:bg-gray-50 hover:scale-105
            ${idx === 0 ? "border-r border-b" : ""}
            ${idx === 1 ? "border-b" : ""}
            ${idx === 2 ? "border-r" : ""}
          `}
                  >
                    {/* ICON */}
                    <Icon size={26} className="text-gray-400 mb-4" />

                    {/* VALUE */}
                    <h3 className="text-xl font-semibold text-gray-900">
                      {count}
                      {item.value.includes("+") && "+"}
                    </h3>

                    {/* LABEL */}
                    <p className="text-sm text-gray-500 mt-1">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">{whyChoose.title}</h2>
            <p className="text-gray-600 text-sm mb-8">{whyChoose.subtitle}</p>
            <Link
              to="/contact"
              className="bg-black text-white px-7 py-3 rounded-md text-sm hover:bg-gray-900 transition"
            >
              {whyChoose.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-24 bg-gray-50">
        <div
          ref={testRef}
          className={`max-w-5xl mx-auto px-6 text-center transition-all duration-700 ${
            testVisible ? "fade-up" : "fade-hidden"
          }`}
        >
          {/* HEADER */}
          <h2 className="text-2xl font-semibold text-gray-900 whitespace-pre-line">
            {testimonials.title}
          </h2>

          <p className="text-gray-600 text-sm mt-4 max-w-xl mx-auto leading-relaxed">
            {testimonials.subtitle}
          </p>

          {/* IMPACT RATING */}
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="text-sm text-gray-500">Impact rating</span>
            <span className="inline-flex items-center gap-1 bg-black text-white text-xs px-3 py-1 rounded-full">
              ★ {testimonials.impactRating}
            </span>
          </div>

          {/* TESTIMONIAL CARDS */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">
            {testimonials.items.map((item, idx) => (
              <div
                key={idx}
                style={{ transitionDelay: `${idx * 120}ms` }}
                className={`
            bg-white border border-gray-200 rounded-2xl p-6
            flex flex-col h-full
            transition-all duration-300
            ${testVisible ? "fade-up" : "fade-hidden"}
            hover:-translate-y-2 hover:shadow-xl
          `}
              >
                {/* QUOTE */}
                <div className="text-gray-200 text-4xl leading-none mb-2 select-none">
                  “
                </div>

                {/* TEXT */}
                <p className="text-sm text-gray-700 leading-relaxed grow">
                  {item.text}
                </p>

                <div className="text-gray-200 text-4xl leading-none mt-2 self-end select-none">
                  ”
                </div>

                {/* DIVIDER */}
                <div className="my-4 h-px bg-gray-100" />

                {/* FOOTER */}
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-gray-900">
                    {item.name}
                  </span>

                  <span className="text-xs font-medium bg-gray-900 text-white px-3 py-1 rounded-full">
                    ⭐ {item.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
