const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");

const userSchema = new mongoose.Schema(
  {
    name:   { type: String, required: true, trim: true },
    email:  {type: String, required: true, 
      unique: true, 
      lowercase: true,
      validate: [validator.isEmail, "Invalid email address"] 
    },
    password: { type: String, required: true, minlength: [6, "Password must be at least 6 characters long"] },
  },
  { timestamps: true }
);

userSchema.statics.register = async function (name, email, password) {
  const existing = await this.findOne({ email: email.toLowerCase() });
  if (existing) throw new Error("Email already exists");

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  const user = await this.create({
    name,
    email: email.toLowerCase(),
    password: hash,
  });

  return user;
};

userSchema.statics.login = async function (email, password) {
  const user = await this.findOne({ email: email.toLowerCase() });
  if (!user) throw new Error("Invalid email or password");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid email or password");

  return user;
};

module.exports = mongoose.model("User", userSchema);
