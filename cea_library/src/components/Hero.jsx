import { NavLink } from "react-router-dom";
import Book3D from "./Book3D";

export default function Hero() {
  return (
    <section className="bg-white min-h-[85vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="relative -translate-y-10">
          <h1 className="serif text-5xl md:text-6xl font-extrabold leading-tight text-slate-900">
            Welcome to <br />
            Our College Library
          </h1>

          <p className="mt-6 text-xl text-slate-700">
            Your gateway to academic excellence and lifelong learning.
          </p>

          <p className="mt-4 text-slate-600 leading-relaxed max-w-xl">
            Explore a rich collection of textbooks, reference materials,
            research journals, and digital resources. Search, reserve, and
            access thousands of books to support your academic and professional
            growth.
          </p>

          <div className="mt-10">
            <button className="bg-slate-900 text-white px-10 py-3 rounded-full text-base font-semibold hover:bg-blue-900 transition">
              <NavLink to="books">Search Books</NavLink>
            </button>
          </div>
        </div>

        {/* Right Side — 3D Book */}
        <div className="hidden md:block h-[720px] w-full overflow-visible">
          <Book3D />
        </div>
      </div>
    </section>
  );
}
