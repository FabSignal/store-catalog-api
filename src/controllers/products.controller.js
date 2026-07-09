import * as productsService from "../services/products.service.js";

export async function getAllProducts(req, res) {
  try {
    const products = await productsService.getProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Internal server error while getting products",
    });
  }
}

export async function getProductById(req, res) {
  try {
    const product = await productsService.getProduct(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Internal server error while getting product",
    });
  }
}

export async function createProduct(req, res) {
  try {
    const result = await productsService.createProduct(req.body);

    if (result.errors) {
      return res.status(400).json({
        message: "Invalid product data",
        errors: result.errors,
      });
    }

    res.status(201).json(result.product);
  } catch (error) {
    res.status(500).json({
      message: "Internal server error while creating product",
    });
  }
}

export async function updateProduct(req, res) {
  try {
    const result = await productsService.updateProduct(req.params.id, req.body);

    if (result.errors) {
      return res.status(400).json({
        message: "Invalid product data",
        errors: result.errors,
      });
    }

    if (!result.product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(result.product);
  } catch (error) {
    res.status(500).json({
      message: "Internal server error while updating product",
    });
  }
}

export async function deleteProduct(req, res) {
  try {
    const product = await productsService.deleteProduct(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error while deleting product",
    });
  }
}
