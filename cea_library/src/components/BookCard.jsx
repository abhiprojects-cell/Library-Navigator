import { useNavigate } from "react-router-dom";
import { useState } from "react";

const FALLBACK_IMAGE = "/book-placeholder.jpg";

export default function BookCard({ book, id }) {
  const navigate = useNavigate();

  const realCover = `https://covers.openlibrary.org/b/title/${encodeURIComponent(
    book.title
  )}-L.jpg`;

  const [imgSrc, setImgSrc] = useState(realCover);

  const handleImageLoad = (e) => {
    // 🔥 Detect fake / blank images from OpenLibrary
    if (e.target.naturalWidth < 50) {
      setImgSrc(FALLBACK_IMAGE);
    }
  };

  const handleImageError = () => {
    setImgSrc(FALLBACK_IMAGE);
  };

  return (
    <div
      onClick={() => navigate(`/books/${id}`)}
      className="group bg-white rounded-3xl p-6 shadow-md
      hover:shadow-xl transition cursor-pointer"
    >
      {/* Image */}
      <div className="w-full h-[260px] rounded-2xl overflow-hidden mb-5 bg-gray-100">
        <img
          src={imgSrc}
          alt={book.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      </div>

      {/* Department */}
      <span className="inline-block text-xs bg-gray-100 text-[#0A2647] px-3 py-1 rounded-full mb-3">
        {book.Department}
      </span>

      {/* Title */}
      <h3 className="font-bold text-lg text-[#0A2647] line-clamp-2 mb-1">
        {book.title}
      </h3>

      {/* Author */}
      <p className="text-sm text-gray-500 line-clamp-1">{book.Author}</p>
    </div>
  );
}
