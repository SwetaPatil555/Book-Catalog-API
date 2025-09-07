const mongoose = require("mongoose");
const Book = require("../models/Book");


const getAllBook = async (req, res) => {
  try {
    const books = await Book.find({}).sort({ createdAt: -1 });
    res.status(200).json(books);
  } catch (error) {
    res.status(400).json({ Error: error.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ Error: "Invalid book id" });
    }
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ Error: "Book not found" });
    res.status(200).json(book);
  } catch (error) {
    res.status(400).json({ Error: error.message });
  }
};

const createBook = async (req, res) => {
  const { title, author, genre, price, inStock } = req.body;
  try {
    const existing = await Book.findOne({ title });
    if (existing) {
      return res.status(409).json({ Error: "Book with this title already exists" });
    }
    if (typeof price !== 'number'|| typeof inStock !== 'boolean') {
      return res.status(400).json({ Error: "Price and inStock must be number or boolen" });
    }
    const newBook = new Book({
      title, author, genre, price, inStock,userId: req.user._id,
      useremail: req.user.email,
    });
    await newBook.save();
    res.status(201).json(newBook);
  } catch (error) {
    res.status(400).json({ Error: error.message });
  }
};

const updateBook = async (req, res) => {
  const { price, inStock } = req.body;
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ Error: "Invalid book id" });
    }

    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ Error: "Book not found" });

    if (book.useremail !== req.user.email) {
      return res.status(403).json({ Error: "Not authorized" });
    }
     if (price !== undefined) {
      if (typeof price !== "number" || price < 0) {
        return res.status(400).json({ Error: "Price must be a non-negative number" });
      }
    }
    
    if (book.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ Error: "Not authorized" });
    }

    if ("userId" in req.body) delete req.body.userId;

    const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(400).json({ Error: error.message });
  }

};

const deleteBook = async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ Error: "Invalid book id" });
    }

    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ Error: "Book not found" });

    if (book.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ Error: "Not authorized" });
    }

    await Book.findByIdAndDelete(id);
    res.status(200).json({ message: "Book deleted" });
  } catch (error) {
    res.status(400).json({ Error: error.message });
  }
};

module.exports = {
  getAllBook,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
