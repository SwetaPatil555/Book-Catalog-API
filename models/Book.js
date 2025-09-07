const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title:   { type: String, required: true, unique: true},
    author:  { type: String, required: true },
    genre:   { type: String, required: true },
    price:   { type: Number, required: true, min: 0 },
    inStock: { type: Boolean, default: true },
    userId:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    useremail: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
