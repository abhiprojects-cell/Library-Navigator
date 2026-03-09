import Book from "../models/Book.js";

/**
 * ➕ Add a new book (Admin)
 */
export const addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * 📚 Get all books
 */
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * 🔍 Get single book by ID
 */
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * ✏️ Update book
 */
export const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * 🗑 Delete book
 */
export const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/**
 * 📦 Borrow a book
 */
export const borrowBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: "Book not available" });
    }

    book.availableCopies -= 1;

    if (book.availableCopies === 0) {
      book.isAvailable = false;
    }

    await book.save();

    res.json({
      message: "Book borrowed successfully",
      book,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
