const express = require("express");
const router = express.Router();

const productController = require("../controller/productcontroller");

// GET all products
router.get("/", productController.getProducts);

// GET product by ID
router.get("/:id", productController.getProductById);

// ADD product
router.post("/", productController.addProduct);

module.exports = router;
