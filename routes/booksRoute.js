import express from "express";
const router = express.Router();
import Book from "../models/bookModel.js";
// ✅ Routes

// Create a new book
router.post("/", async (req, res) => {
  try {
    if (!req.body.title || !req.body.author || !req.body.publishedYear) {
      return res.status(400).json({
        message: "All fields are required: title, author, publishedYear",
      });
    }

    const book = new Book({
      title: req.body.title,
      author: req.body.author,
      publishedYear: req.body.publishedYear,
    });

    const savedBook = await book.save();
    return res.status(201).json(savedBook);
  } catch (error) {
    console.error("Error saving book:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// Get all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    return res.status(200).json({ count: books.length, data: books });
  } catch (error) {
    console.error("Error fetching books:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// Get book by id
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const book = await Book.findById(id);
    return res.status(200).json(book);
  } catch (error) {
    console.error("Error fetching books:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

//update book by id
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    if (!req.body.title || !req.body.author || !req.body.publishedYear) {
      return res.status(400).json({
        message: "All fields are required: title, author, publishedYear",
      });
    }
    const updatedBook = await Book.findByIdAndUpdate(id, req.body);
    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    return res
      .status(200)
      .send({ message: "Book updated successfully", data: updatedBook });
  } catch (error) {
    console.error("Error updating book:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

//delete book by id
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    return res
      .status(200)
      .send({ message: "Book deleted successfully", data: deletedBook });
  } catch (error) {
    console.error("Error deleting book:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;