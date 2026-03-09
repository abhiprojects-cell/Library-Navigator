import { useState, useMemo, useEffect } from "react";
import BookCard from "../components/BookCard";
import { Search, X } from "lucide-react";
import Footer from "../components/Footer";

export default function Books() {
  const API = "http://localhost:5000/api/books";

  const [booksData, setBooksData] = useState([]);
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");

  // FETCH FROM BACKEND
  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setBooksData(data));
  }, []);

  // Unique departments
  const departments = useMemo(() => {
    return [...new Set(booksData.map((b) => b.department))];
  }, [booksData]);

  // Search logic (same behavior as before)
  const filteredBooks = useMemo(() => {
    if (query.trim().length < 2) return [];

    const q = query.toLowerCase();

    return booksData.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q);

      const matchesDept = department ? book.department === department : true;

      return matchesSearch && matchesDept;
    });
  }, [query, department, booksData]);

  const clearFilters = () => {
    setQuery("");
    setDepartment("");
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* HEADER */}
      <section className="bg-[#0A2647] text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="serif text-4xl md:text-5xl font-bold mb-4">
            Library Catalog
          </h1>
          <p className="text-blue-200 text-lg">
            Search book name
          </p>
        </div>
      </section>

      {/* SEARCH */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* SEARCH INPUT */}
            <div className="relative md:col-span-2">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                placeholder="Search by book name or author..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-4 rounded-xl border border-gray-200"
              />

              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* DEPARTMENT */}
            <div className="relative">
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="
      w-full appearance-none
      px-5 py-4 pr-10
      rounded-xl
      border border-gray-200
      bg-white
      text-gray-700
      shadow-sm
      focus:outline-none
      focus:ring-2 focus:ring-[#0A2647]/20
      hover:border-[#0A2647]/40
      transition
    "
              >
                <option value="">All Departments</option>

                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              {/* Custom arrow */}
              <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-400">
                ▼
              </div>
            </div>
          </div>

          {/* RESULT COUNT */}
          {query.trim().length >= 2 && (
            <div className="mt-6 flex justify-between text-sm text-gray-500">
              Showing <b>{filteredBooks.length}</b> results
              {(query || department) && (
                <button onClick={clearFilters} className="font-medium">
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* CONTENT */}

        {query.trim().length < 2 ? (
          <div className="text-center py-12">
            <h2 className="serif text-4xl font-bold mb-6">Search Your Books</h2>
            <p className="text-gray-600">
              Start typing a book title or author name
            </p>
          </div>
        ) : filteredBooks.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-fadeIn">
            {filteredBooks.map((book) => {
              const id = encodeURIComponent(`${book.title}__${book.author}`);
              return <BookCard key={id} book={book} id={id} />;
            })}
          </div>
        ) : (
          <div className="text-center py-32 text-gray-400">
            <h3 className="text-2xl font-bold mb-2">No books found</h3>
            <p>Try a different title, author, or department ❌</p>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
