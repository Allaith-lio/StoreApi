const productController = require("../Controllers/ProductController");
const Express = require("express");
const router = Express.Router();

router
  .route("/")
  .get(productController.getAllProduct)
  .post(productController.CreateProduct);

router
  .route("/:id")
  .get(productController.getProduct)
  .patch(productController.updateProduct)
  .delete(productController.deleteProduct);

router.route("/Search").get(productController.SearchProduct);
module.exports = router;
