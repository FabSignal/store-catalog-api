import { db } from "../config/firebase.js";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";

const productsCollection = collection(db, "products");

export async function findAllProducts() {
  const snapshot = await getDocs(productsCollection);
  const products = [];

  snapshot.forEach((productDoc) => {
    products.push({
      id: productDoc.id,
      ...productDoc.data(),
    });
  });

  return products;
}

export async function findProductById(id) {
  const productReference = doc(productsCollection, id);
  const productSnapshot = await getDoc(productReference);

  if (!productSnapshot.exists()) {
    return null;
  }

  return {
    id: productSnapshot.id,
    ...productSnapshot.data(),
  };
}

export async function createProduct(productData) {
  const createdProduct = await addDoc(productsCollection, productData);
  return {
    id: createdProduct.id,
    ...productData,
  };
}

export async function updateProductById(id, productData) {
  const productReference = doc(productsCollection, id);
  const currentProduct = await getDoc(productReference);

  if (!currentProduct.exists()) {
    return null;
  }

  await updateDoc(productReference, productData);

  return {
    id,
    ...currentProduct.data(),
    ...productData,
  };
}

export async function deleteProductById(id) {
  const productReference = doc(productsCollection, id);
  const currentProduct = await getDoc(productReference);

  if (!currentProduct.exists()) {
    return null;
  }

  await deleteDoc(productReference);

  return {
    id,
    ...currentProduct.data(),
  };
}
