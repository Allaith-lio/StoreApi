const mongoose = require("mongoose");

const ProductsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
  },
  price: {
    type: Number,
    required: [true, "Product price is required "],
  },
  // comments: {
  //   type: mongoose.Types.ObjectId,
  //   ref: "review",
  // },
  AboutTheProduct: {
    type: String,
    required: [true, "Product About is required"],
  },
  Category: {
    type: String,
    required: [true, "Product Category is required"],
    enum: [
      "Electronics",
      "Fashion",
      "Home & Kitchen",
      "Beauty & Personal Care",
      "Sports",
      "Groceries",
    ],
    default: "Electronics",
  },
  Stock: {
    type: Number,
    required: [true, "Product Stock is required"],
    min: [0],
    defalut: 0,
  },
});

module.exports = mongoose.model("product", ProductsSchema);
