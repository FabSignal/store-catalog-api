import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from "../controllers/products.controller.js";
import { authentication } from "../middlewares/authentication.js";

const router = express.Router();

router.use("/products", authentication);

router.get("/products", getAllProducts);
router.get("/products/:id", getProductById);
router.post("/products/create", createProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

export default router;
