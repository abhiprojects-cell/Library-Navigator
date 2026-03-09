import { useEffect, useState } from "react";
import { BookOpen, Award, Target, Eye } from "lucide-react";
import Footer from "../components/Footer";

const images = [
  "/library1.jpg",
  "/library2.jpg",
  "/library3.jpg",
  "/library4.jpg",
  "/library5.jpg",
];

export default function About() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 🔵 Navy Blue Header */}
      <section className="bg-[#0A2647] text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className=" serif text-4xl md:text-5xl font-bold mb-4">
            About Our College Library
          </h1>
          <p className="text-blue-200 max-w-2xl text-lg">
            A modern learning space built to support students, researchers and
            faculty with the best academic resources.
          </p>
        </div>
      </section>

      {/* 🖼 Smooth Sliding Image */}
      <section className="max-w-6xl mx-auto px-6 mt-12">
        <div className="bg-white rounded-3xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] overflow-hidden">
          <div className="relative h-[420px] overflow-hidden">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="Library"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                  index === current ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Mission */}
          <div
            className="group bg-white p-12 rounded-3xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)]
      hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.18)]
      hover:-translate-y-2 hover:scale-[1.02]
      transition-all duration-300"
          >
            <div
              className="w-16 h-16 bg-[#0A2647]/10 text-[#0A2647] rounded-2xl flex items-center justify-center mb-8
        group-hover:bg-[#0A2647] group-hover:text-white transition"
            >
              <Target size={32} />
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>

            <p className="text-slate-600 leading-relaxed text-lg">
              To provide a vibrant learning environment that facilitates the
              exchange of ideas and the creation of knowledge. We strive to
              empower our students and faculty with the highest quality
              information resources and services.
            </p>
          </div>

          {/* Vision */}
          <div
            className="group bg-white p-12 rounded-3xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)]
      hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.18)]
      hover:-translate-y-2 hover:scale-[1.02]
      transition-all duration-300"
          >
            <div
              className="w-16 h-16 bg-[#0A2647]/10 text-[#0A2647] rounded-2xl flex items-center justify-center mb-8
        group-hover:bg-[#0A2647] group-hover:text-white transition"
            >
              <Eye size={32} />
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Vision
            </h2>

            <p className="text-slate-600 leading-relaxed text-lg">
              To be a world-class academic information center, fostering
              innovation, lifelong learning, and intellectual growth in the
              field of engineering and technology.
            </p>
          </div>
        </div>
      </section>

      {/* 🏛 Library Facilities */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#0A2647] mb-16 text-center">
            Library Facilities
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-white shadow-md rounded-full flex items-center justify-center mx-auto mb-6 text-[#0A2647]">
                <BookOpen size={36} />
              </div>
              <h4 className="font-bold text-xl mb-2 text-[#0A2647]">
                50,000+ Books
              </h4>
              <p className="text-gray-500">
                Extensive collection covering all engineering domains.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-white shadow-md rounded-full flex items-center justify-center mx-auto mb-6 text-[#0A2647]">
                <Award size={36} />
              </div>
              <h4 className="font-bold text-xl mb-2 text-[#0A2647]">
                Digital Lab
              </h4>
              <p className="text-gray-500">
                High-speed internet access for e-journal browsing.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-white shadow-md rounded-full flex items-center justify-center mx-auto mb-6 text-[#0A2647]">
                <Target size={36} />
              </div>
              <h4 className="font-bold text-xl mb-2 text-[#0A2647]">
                Reading Hall
              </h4>
              <p className="text-gray-500">
                Spacious reading rooms with a seating capacity of 200+.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-white shadow-md rounded-full flex items-center justify-center mx-auto mb-6 text-[#0A2647]">
                <Eye size={36} />
              </div>
              <h4 className="font-bold text-xl mb-2 text-[#0A2647]">
                Reference Section
              </h4>
              <p className="text-gray-500">
                Dedicated space for rare books and encyclopedias.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
}
