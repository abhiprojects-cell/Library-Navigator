import { useEffect, useState } from "react";
import {
  BookOpen,
  Search,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Layers,
  User,
  FileText,
  CheckCircle,
  AlertCircle,
  Library,
} from "lucide-react";

export default function Books() {
  const API = "http://localhost:5000/api/books";

  const [books, setBooks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    totalCopies: "",
    availableCopies: "",
  });
  const departments = [
    "All Departments",
    "General Engineering",
    "Mechanical Engineering",
    "Computer Science & Engineering",
    "Electrical & Electronics Engineering",
    "Electronics & Communication Engineering",
    "Basic Science & Humanities",
    "Civil Engineering",
  ];

  // ================= FETCH =================
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await fetch(API);
      const data = await res.json();
      setBooks(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // ================= FORM =================
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ================= ADD / UPDATE =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${API}/${editingId}` : API;

    try {
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      setEditingId(null);
      setForm({
        title: "",
        author: "",
        description: "",
        totalCopies: "",
        availableCopies: "",
      });

      fetchBooks();
    } catch (error) {
      console.error("Error saving book:", error);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({
      title: "",
      author: "",
      description: "",
      totalCopies: "",
      availableCopies: "",
    });
  };

  // ================= EDIT =================
  const editBook = (book) => {
    setEditingId(book._id);
    setForm(book);
    // Scroll to top to see form
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ================= DELETE =================
  const deleteBook = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      fetchBooks();
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  // Filter books - show ONLY matching books when typing
  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <Library className="w-8 h-8 text-indigo-600" />
            Book Management
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Add, edit, and manage the extensive collection of books in the
            library.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* LEFT COLUMN: FORM */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden sticky top-8">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={`p-1.5 rounded-lg ${editingId ? "bg-amber-100 text-amber-600" : "bg-indigo-100 text-indigo-600"}`}
                  >
                    {editingId ? (
                      <Edit2 className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                  <h2 className="font-semibold text-gray-900">
                    {editingId ? "Edit Book" : "Add New Book"}
                  </h2>
                </div>
                {editingId && (
                  <button
                    onClick={cancelEdit}
                    className="text-xs text-gray-500 hover:text-gray-700 underline"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Title */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Book Title
                  </label>
                  <div className="relative group">
                    <BookOpen className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      name="title"
                      placeholder="e.g. The Great Gatsby"
                      value={form.title}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Author */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Author
                  </label>
                  <div className="relative group">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      name="author"
                      placeholder="e.g. F. Scott Fitzgerald"
                      value={form.author}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                      required
                    />
                  </div>
                </div>
                {/* Department */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Department
                  </label>

                  <div className="relative group">
                    <Library className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />

                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                    >
                      {departments.map((dept, index) => (
                        <option key={index} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Copies Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Total
                    </label>
                    <div className="relative group">
                      <Layers className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                      <input
                        name="totalCopies"
                        type="number"
                        placeholder="0"
                        value={form.totalCopies}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Available
                    </label>
                    <div className="relative group">
                      <CheckCircle className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                      <input
                        name="availableCopies"
                        type="number"
                        placeholder="0"
                        value={form.availableCopies}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Description
                  </label>
                  <div className="relative group">
                    <FileText className="w-4 h-4 absolute left-3 top-3 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                    <textarea
                      name="description"
                      rows="4"
                      placeholder="Brief summary of the book..."
                      value={form.description}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none resize-none"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className={`w-full flex items-center justify-center gap-2 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-lg active:scale-[0.98] ${
                    editingId
                      ? "bg-amber-500 hover:bg-amber-600 shadow-amber-200"
                      : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"
                  }`}
                >
                  {editingId ? (
                    <Save className="w-5 h-5" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                  {editingId ? "Update Book Details" : "Add to Library"}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: LIST */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search Bar */}
            <div className="bg-white p-2 rounded-xl border border-gray-200 shadow-sm flex items-center gap-2">
              <Search className="w-5 h-5 text-gray-400 ml-2" />
              <input
                type="text"
                placeholder="Search for the book to edit or remove..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 py-2 px-2 text-sm outline-none placeholder:text-gray-400"
              />
            </div>

            <div className="flex items-center justify-between px-1">
              <h2 className="text-xl font-bold text-gray-900">
                Library Collection
              </h2>
              <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                {books.length} Books
              </span>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="bg-white h-40 rounded-2xl border border-gray-100 animate-pulse"
                  ></div>
                ))}
              </div>
            ) : filteredBooks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-200 rounded-3xl bg-white text-gray-400">
                <Search className="w-12 h-12 mb-3 opacity-20" />
                <h3 className="text-lg font-semibold text-gray-500 mb-2">
                  Search for the book to edit or remove
                </h3>
                <p className="text-sm text-gray-400">
                  {search
                    ? "No books match your search."
                    : "Start typing in the search box above to view matching books."}
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredBooks.map((book) => {
                  const isAvailable = book.availableCopies > 0;
                  const availabilityPercentage = Math.min(
                    100,
                    Math.round((book.availableCopies / book.totalCopies) * 100),
                  );

                  return (
                    <div
                      key={book._id}
                      className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-200 hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col h-full bg-gradient-to-br from-white to-gray-50/50"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1 pr-2">
                          <h3
                            className="font-bold text-gray-900 leading-tight mb-1 line-clamp-2"
                            title={book.title}
                          >
                            {book.title}
                          </h3>
                          <p className="text-sm text-gray-500 font-medium flex items-center gap-1.5">
                            <User className="w-3 h-3" />
                            {book.author}
                          </p>
                        </div>
                        <div
                          className={`shrink-0 px-2 py-1 rounded text-xs font-bold border ${isAvailable ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-red-50 text-red-700 border-red-100"}`}
                        >
                          {isAvailable ? "In Stock" : "Out of Stock"}
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">
                        {book.description}
                      </p>

                      <div className="mt-auto space-y-4">
                        {/* Availability Bar */}
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-gray-500 font-medium">
                              Availability
                            </span>
                            <span className="text-gray-900 font-bold">
                              {book.availableCopies}{" "}
                              <span className="text-gray-400 font-normal">
                                / {book.totalCopies}
                              </span>
                            </span>
                          </div>
                          <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${isAvailable ? "bg-indigo-500" : "bg-red-400"}`}
                              style={{ width: `${availabilityPercentage}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-4 border-t border-gray-100 flex items-center gap-2">
                          <button
                            onClick={() => editBook(book)}
                            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-50 text-gray-700 hover:bg-amber-50 hover:text-amber-700 text-xs font-bold transition-colors"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          <button
                            onClick={() => deleteBook(book._id)}
                            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-50 text-gray-700 hover:bg-red-50 hover:text-red-700 text-xs font-bold transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
