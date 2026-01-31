import data from "../data/data.json";
import { MapPin, Phone, Mail } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

/* ================= COMPONENT ================= */

const Contact = () => {
  const { pageHeader, intro, contactCards, cta } = data.contact;

  const contactIconMap = {
    "Office Address": MapPin,
    Phone: Phone,
    Email: Mail,
  };

  const [headerRef, headerVisible] = useReveal();
  const [introRef, introVisible] = useReveal();
  const [cardsRef, cardsVisible] = useReveal();
  const [formRef, formVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();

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
          <p className="text-sm text-gray-500 mt-2">
            {pageHeader.breadcrumb.join(" / ")}
          </p>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-20">
        <div
          ref={introRef}
          className={`max-w-7xl mx-auto px-6 text-center transition-all duration-700 ${
            introVisible ? "fade-up" : "fade-hidden"
          }`}
        >
          <h2 className="text-2xl font-semibold">{intro.title}</h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            {intro.subtitle}
          </p>
        </div>
      </section>

      {/* ================= CONTACT INFO CARDS ================= */}
      <section className="py-10">
        <div
          ref={cardsRef}
          className="max-w-7xl mx-auto px-6 grid gap-6 md:grid-cols-3"
        >
          {contactCards.map((card, idx) => {
            const Icon = contactIconMap[card.title];
            let content = card.value;

            if (card.title === "Phone") {
              content = (
                <a
                  href={`tel:${card.value.replace(/\s+/g, "")}`}
                  className="hover:underline"
                >
                  {card.value}
                </a>
              );
            }

            if (card.title === "Email") {
              content = (
                <a
                  href={`mailto:${card.value}`}
                  className="hover:underline"
                >
                  {card.value}
                </a>
              );
            }

            return (
              <div
                key={idx}
                style={{ transitionDelay: `${idx * 120}ms` }}
                className={`bg-black text-white p-8 text-center rounded-2xl
                  border border-white/10 transition-all duration-500
                  ${
                    cardsVisible ? "fade-up" : "fade-hidden"
                  }
                  hover:-translate-y-2 hover:shadow-2xl`}
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center">
                  <Icon size={22} />
                </div>

                <h3 className="font-semibold text-lg mb-2">
                  {card.title}
                </h3>
                <p className="text-sm opacity-90">{content}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="py-20 bg-gray-50">
        <div
          ref={formRef}
          className={`max-w-3xl mx-auto px-6 transition-all duration-700 ${
            formVisible ? "fade-up" : "fade-hidden"
          }`}
        >
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <h3 className="font-semibold text-2xl mb-2">
              Leave a Message
            </h3>
            <p className="text-gray-500 mb-8 text-sm">
              We’ll get back to you as soon as possible.
            </p>

            <form className="grid gap-6">
              <div className="grid md:grid-cols-3 gap-4">
                {["Your Name", "Your Email", "Subject"].map(
                  (label, i) => (
                    <div key={i}>
                      <label className="text-sm text-gray-600 mb-1 block">
                        {label}
                      </label>
                      <input
                        className="w-full border rounded-xl px-4 py-3
                          focus:outline-none focus:ring-2
                          focus:ring-black transition"
                      />
                    </div>
                  )
                )}
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  className="w-full border rounded-xl px-4 py-3
                    focus:outline-none focus:ring-2
                    focus:ring-black resize-none transition"
                />
              </div>

              <button
                className="bg-black text-white px-10 py-3 rounded-xl w-fit
                  hover:bg-gray-900 transition"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-16 bg-gray-50">
        <div
          ref={ctaRef}
          className={`max-w-7xl mx-auto px-6 flex flex-col md:flex-row
            items-center justify-between gap-6 transition-all duration-700 ${
              ctaVisible ? "fade-up" : "fade-hidden"
            }`}
        >
          <div>
            <h3 className="font-semibold text-lg">{cta.title}</h3>
            <p className="text-gray-600 mt-1">{cta.description}</p>
          </div>

          <button
            className="bg-black text-white px-8 py-3 rounded-xl
              hover:bg-gray-900 transition"
          >
            {cta.button}
          </button>
        </div>
      </section>
    </main>
  );
};

export default Contact;
