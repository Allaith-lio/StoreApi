const { json } = require("express");
const Product = require("../modules/ProductsSchema");
const catchAsync = require("../Utlis/catchAsync");

exports.getAllProduct = catchAsync(async (req, res, next) => {
  const SORTS = {
    price: { price: 1, _id: 1 },
    "-price": { price: -1, _id: 1 },
    Category: { Category: 1 },
  };

  const reqString = [...req.query.filter].join("").split(",");
  const CategoryFields = ["Electronics", "Sports"];
  const query = {};
  if (req.query.filter) {
    const category = String(req.query.filter).trim();
    if (!CategoryFields.includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }
    query.Category = category;
  }
  const Sort = SORTS[req.query.sort ?? "price"];
  const products = await Product.find(query);

  if (Sort) {
    const sortedProducts = await Product.find(query).sort(Sort);
    return res.status(200).json({
      message: "Success",
      ProductNumber: sortedProducts.length,
      data: { data: sortedProducts },
    });
  }
  // const pro = await Product.find({}).sort(Sort);
  // res.status(200).json({
  //   message: "Success",
  //   ProductNumber: products.length,
  //   data: {
  //     data: pro,
  //   },
  // });
});

exports.getProduct = catchAsync(async (req, res, next) => {
  const { id } = req.body;
  const prod = await Product.findOne({ id });
  res.status(200).json({
    message: "succes",
    ProductNumber: prod.length,
    data: {
      data: prod,
    },
  });
});

exports.CreateProduct = catchAsync(async (req, res, next) => {
  const { name, price } = req.body;

  const Pro = await Product.create({ name, price });

  res.status(201).json({
    message: "succes",
  });
});

exports.updateProduct = catchAsync(async (req, res, next) => {
  const { id } = req.body;
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).json({
      message: "please enter a new name and a new value for the Task!",
    });
  }
  const updatedProd = await Product.findByIdAndUpdate(
    id,
    { name, price },
    { new: true, runValidators: true },
  );
  res.status(201).json({
    message: "success",
  });
});

exports.deleteProduct = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  console.log(req.params);

  await Product.findOneAndDelete(id);

  if (!id) {
    return res.status(404).json({
      message: "please provide us an id",
    });
  }
  res.status(200).json({
    message: "Deleted!",
  });
});

exports.SearchProduct = catchAsync(async (req, res, next) => {
  const { name, Category } = req.query;

  const options = {};
  if (name) options.name = { $regex: name, $options: "i" };
  if (Category) options.Category = Category;

  const products = await Product.find(options);
  res.status(200).json({
    numOfProducts: products.length,
    data: {
      data: products,
    },
  });
});

// app.get("/search", async (req, res) => {
//   try {

//     const { name, category } = req.query;

//     // Build search criteria
//     const criteria = {};
//     if (name) criteria.name = { $regex: name, $options: "i" }; // Case-insensitive search
//     if (category) criteria.category = { $regex: category, $options: "i" };

//     // Search items in the database
//     const items = await Item.find(criteria);

//     res.json(items);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error occurred during search" });
//   }
// });
