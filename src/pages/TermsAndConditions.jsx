import data from "../data/data.json";

const TermsAndConditions = () => {
  const { title, lastUpdated, intro, sections } = data.termsAndConditions;

  return (
    <section className="grow bg-gray-50 py-10 sm:py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Last updated: {lastUpdated}
          </p>

          <p className="mt-6 text-gray-700 leading-relaxed text-sm sm:text-base">
            {intro}
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-6 sm:space-y-8">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8"
            >
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-gray-900 shrink-0" />
                {section.heading}
              </h2>

              <ul className="space-y-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                {section.content.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gray-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TermsAndConditions;
