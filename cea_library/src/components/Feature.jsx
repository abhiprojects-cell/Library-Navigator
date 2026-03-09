export default function Features() {
  return (
    <section className="relative py-15 bg-gradient-to-b from-white via-slate-50 to-white">
      {/* subtle top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[2px] bg-slate-300"></div>

      <div className="max-w-[1400px] mx-auto px-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="serif text-5xl font-bold text-slate-900">
            Designed for Academic Excellence
          </h2>
          <p className="mt-6 text-lg text-slate-600">
            Our digital library system is built to support students, faculty,
            and researchers with powerful tools and seamless access to
            knowledge.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          {/* Card 1 */}
          <div
            className="bg-white rounded-[32px] p-14 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)] 
          hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.18)] hover:-translate-y-2 
          transition-all duration-300"
          >
            <h3 className="serif text-3xl font-semibold text-slate-900 mb-6">
              Vast Academic Collection
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Access thousands of textbooks, reference books, research journals,
              and digital resources carefully curated for every department of
              the college.
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="bg-white rounded-[32px] p-14 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)] 
          hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.18)] hover:-translate-y-2 
          transition-all duration-300"
          >
            <h3 className="serif text-3xl font-semibold text-slate-900 mb-6">
              Smart Book Management
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Search, filter, and reserve books instantly. Track availability,
              due dates, and your borrowing history through one unified system.
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="bg-white rounded-[32px] p-14 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)] 
          hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.18)] hover:-translate-y-2 
          transition-all duration-300"
          >
            <h3 className="serif text-3xl font-semibold text-slate-900 mb-6">
              Student-Focused Experience
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Designed with students in mind, the interface makes discovering,
              reserving, and managing books simple, fast, and intuitive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
