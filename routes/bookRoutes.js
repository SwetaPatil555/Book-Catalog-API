const express = require("express");
const authUser = require("../middleware/userAuthMiddleware");
const {
  getAllBook,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookControllers");

const router = express.Router();


router.get("/", getAllBook);
router.get("/:id", getBookById);
router.post("/", authUser, createBook);
router.put("/:id", authUser, updateBook);     
router.delete("/:id", authUser, deleteBook);

module.exports = router;
