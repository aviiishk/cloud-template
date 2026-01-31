import { Link } from "react-router-dom";
import data from "../data/data.json";
import { Users, Calendar, FileText, Rocket } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { useCountUp } from "../hooks/useCountUp";

const statsIcons = {
  people: Users,
  years: Calendar,
  programs: FileText,
  communities: Rocket,
};

const About = () => {
  const { pageHeader, about, stats, testimonials } = data.about;

  const [headerRef, headerVisible] = useReveal();
  const [aboutRef, aboutVisible] = useReveal();
  const [statsRef, statsVisible] = useReveal();
  const [testRef, testVisible] = useReveal();

  return (
    <main className="grow overflow-hidden">
      {/* ================= PAGE HEADER ================= */}
      <section className="bg-gray-50">
        <div
          ref={headerRef}
          className={`max-w-7xl mx-auto px-6 py-16 transition-all duration-700 ${
            headerVisible ? "fade-up" : "fade-hidden"
          }`}
        >
          <h1 className="text-3xl font-semibold">{pageHeader.title}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {pageHeader.breadcrumb.join(" / ")}
          </p>
        </div>
      </section>

      {/* ================= ABOUT CONTENT ================= */}
      <section className="py-20">
        <div
          ref={aboutRef}
          className={`max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start transition-all duration-700 ${
            aboutVisible ? "fade-up" : "fade-hidden"
          }`}
        >
          {/* IMAGE */}
          <div>
            <img
              src={about.image}
              alt="About"
              className="rounded-lg w-full object-cover"
            />
          </div>

          {/* CONTENT */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">{about.title}</h2>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {about.description}
            </p>

            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              {about.points.map((item, idx) => (
                <div
                  key={idx}
                  style={{ transitionDelay: `${idx * 120}ms` }}
                  className={`transition-all duration-700 ${
                    aboutVisible ? "fade-up" : "fade-hidden"
                  }`}
                >
                  <h4 className="font-semibold text-black mb-1">
                    {item.title}
                  </h4>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center justify-center
              bg-black text-white px-6 py-3 rounded-md
              hover:bg-gray-900 transition"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* ================= STATS (COUNT-UP) ================= */}
      <section className="bg-gray-50">
        <div
          ref={statsRef}
          className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {stats.map((item, idx) => {
            const Icon = statsIcons[item.key];

            const numericValue =
              typeof item.value === "number"
                ? item.value
                : parseInt(item.value.replace(/\D/g, ""), 10);

            const count = useCountUp({
              start: 0,
              end: numericValue,
              duration: 1500,
              enabled: statsVisible,
            });

            return (
              <div
                key={idx}
                style={{ transitionDelay: `${idx * 120}ms` }}
                className={`space-y-2 transition-all duration-700 ${
                  statsVisible ? "fade-up" : "fade-hidden"
                } hover:scale-105`}
              >
                <Icon size={28} className="mx-auto text-gray-500" />

                <h3 className="font-semibold text-lg">
                  {count}
                  {typeof item.value === "string" &&
                    item.value.includes("+") &&
                    "+"}
                </h3>

                <p className="text-sm text-gray-500">{item.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-20">
        <div
          ref={testRef}
          className={`max-w-4xl mx-auto px-6 text-center transition-all duration-700 ${
            testVisible ? "fade-up" : "fade-hidden"
          }`}
        >
          <h2 className="text-2xl font-semibold whitespace-pre-line">
            {testimonials.title}
          </h2>

          <p className="text-gray-600 text-sm mt-3 max-w-xl mx-auto">
            {testimonials.subtitle}
          </p>

          <div className="mt-4">
            <span className="text-sm text-gray-500 mr-2">Impact rating</span>
            <span className="inline-block bg-black text-white text-xs px-3 py-1 rounded-full">
              ★ {testimonials.impactRating}
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12 text-left">
            {testimonials.items.map((item, idx) => (
              <div
                key={idx}
                style={{ transitionDelay: `${idx * 120}ms` }}
                className={`bg-white border rounded-xl p-6 transition-all duration-300 ${
                  testVisible ? "fade-up" : "fade-hidden"
                } hover:-translate-y-2 hover:shadow-xl`}
              >
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.text}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold text-sm">{item.name}</span>
                  <span className="bg-black text-white text-xs px-2 py-1 rounded-full">
                    ★ {item.rating}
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

export default About;
