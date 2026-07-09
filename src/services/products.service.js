import * as productsModel from "../models/products.model.js";

const allowedProductFields = [
  "name",
  "description",
  "price",
  "category",
  "stock",
  "active",
];

function isValidObject(value) {
  return value && typeof value === "object" && !Array.isArray(value);
}

function isBlankString(value) {
  return typeof value === "string" && value.trim().length === 0;
}

function validateProductData(productData, isPartial = false) {
  const errors = [];

  if (!isValidObject(productData)) {
    return ["product data must be a JSON object"];
  }

  const receivedFields = Object.keys(productData);
  const unknownFields = receivedFields.filter(
    (field) => !allowedProductFields.includes(field),
  );

  if (unknownFields.length > 0) {
    errors.push(`unsupported fields: ${unknownFields.join(", ")}`);
  }

  if (isPartial && receivedFields.length === 0) {
    errors.push("at least one field is required to update a product");
  }

  if (!isPartial || productData.name !== undefined) {
    if (
      typeof productData.name !== "string" ||
      isBlankString(productData.name)
    ) {
      errors.push("name is required and must be a string");
    }
  }

  if (!isPartial || productData.price !== undefined) {
    if (typeof productData.price !== "number" || productData.price <= 0) {
      errors.push("price is required and must be a number greater than 0");
    }
  }

  if (!isPartial || productData.category !== undefined) {
    if (
      typeof productData.category !== "string" ||
      isBlankString(productData.category)
    ) {
      errors.push("category is required and must be a string");
    }
  }

  if (
    productData.description !== undefined &&
    typeof productData.description !== "string"
  ) {
    errors.push("description must be a string");
  }

  if (productData.stock !== undefined) {
    if (typeof productData.stock !== "number" || productData.stock < 0) {
      errors.push("stock must be a number greater than or equal to 0");
    }
  }

  if (
    productData.active !== undefined &&
    typeof productData.active !== "boolean"
  ) {
    errors.push("active must be a boolean");
  }

  return errors;
}

function normalizeProductData(productData) {
  return {
    name: productData.name.trim(),
    description: productData.description?.trim() ?? "",
    price: productData.price,
    category: productData.category.trim(),
    stock: productData.stock ?? 0,
    active: productData.active ?? true,
  };
}

function normalizeProductUpdate(productData) {
  const normalizedProduct = {};

  for (const field of allowedProductFields) {
    if (productData[field] !== undefined) {
      normalizedProduct[field] =
        typeof productData[field] === "string"
          ? productData[field].trim()
          : productData[field];
    }
  }

  return normalizedProduct;
}

export async function getProducts() {
  return productsModel.findAllProducts();
}

export async function getProduct(id) {
  return productsModel.findProductById(id);
}

export async function createProduct(productData) {
  const errors = validateProductData(productData);

  if (errors.length > 0) {
    return { errors };
  }

  const normalizedProduct = normalizeProductData(productData);
  const product = await productsModel.createProduct(normalizedProduct);

  return { product };
}

export async function updateProduct(id, productData) {
  const errors = validateProductData(productData, true);

  if (errors.length > 0) {
    return { errors };
  }

  const normalizedProduct = normalizeProductUpdate(productData);
  const product = await productsModel.updateProductById(id, normalizedProduct);

  return { product };
}

export async function deleteProduct(id) {
  return productsModel.deleteProductById(id);
}
