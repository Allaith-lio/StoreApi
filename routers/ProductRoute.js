const productController = require("../Controllers/ProductController");
const Express = require("express");
const router = Express.Router();
router.route("/search").get(productController.SearchProduct);
router
  .route("/")
  .get(productController.getAllProduct)
  .post(productController.CreateProduct);

router
  .route("/:id")
  .get(productController.getProduct)
  .patch(productController.updateProduct)
  .delete(productController.deleteProduct);

module.exports = router;
