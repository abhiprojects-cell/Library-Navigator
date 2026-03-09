import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import booksData from "../data/books.json";
import { ArrowLeft, Clock } from "lucide-react";

const FALLBACK_IMAGE = "/book-placeholder.jpg";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const decodedId = decodeURIComponent(id);
  const [bookName, author] = decodedId.split("__");

  const book = booksData.find(
    (b) => b["Book Name"] === bookName && b.Author === author,
  );

  const [mongoBookId, setMongoBookId] = useState(null);
  const [imgSrc, setImgSrc] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔥 FIND SAME BOOK IN MONGODB
  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find(
          (b) => b.title === book["Book Name"] && b.author === book.Author,
        );
        if (found) setMongoBookId(found._id);
      });

    const cover = `https://covers.openlibrary.org/b/title/${encodeURIComponent(
      book["Book Name"],
    )}-L.jpg`;
    setImgSrc(cover);
  }, [book]);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        Book not found
      </div>
    );
  }

  // 🔥 FIXED BOOK NOW → NO POPUP, USES JWT TOKEN
  const bookNow = async () => {
    if (!mongoBookId) {
      alert("Book not synced yet. Please wait...");
      return;
    }

    // CHECK LOGIN FIRST
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to book this book!");
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ← YOUR BACKEND JWT
        },
        body: JSON.stringify({
          bookId: mongoBookId,
          // REMOVED userName prompt - backend gets from JWT
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Booking requested successfully!");
        navigate("/profile"); // Go see your booking!
      } else {
        alert(`❌ ${data.message}`);
      }
    } catch (err) {
      alert("Failed to request book. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-[#0A2647] mb-10"
        >
          <ArrowLeft size={18} /> Back to Books
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-10 md:flex gap-12">
          <div className="w-full md:w-[260px]">
            <div className="w-full h-[380px] rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={imgSrc}
                alt={book["Book Name"]}
                onError={() => setImgSrc(FALLBACK_IMAGE)}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex-1">
            <span className="bg-[#0A2647]/10 text-[#0A2647] px-4 py-1 rounded-full text-sm font-bold">
              {book.Department}
            </span>

            <h1 className="text-4xl font-bold mt-4">{book["Book Name"]}</h1>

            <p className="text-gray-500 mt-2">By {book.Author}</p>

            <p className="mt-6">{book["Unique Book Description"]}</p>

            <p className="mt-6 font-bold">
              Copies Available: {book["Number of Copies"]}
            </p>

            <button
              onClick={bookNow}
              disabled={loading}
              className="mt-8 bg-[#0A2647] text-white px-10 py-4 rounded-xl flex items-center gap-3 hover:bg-blue-900 transition-all disabled:opacity-50"
            >
              <Clock size={20} />
              {loading ? "Requesting..." : "Book Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
