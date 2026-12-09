import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { validateProduct } from "../../utils/validateProduct";

const productsRef = collection(db, "productos");

export const getProducts = async () => {
  try {
    const snapshot = await getDocs(productsRef);
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
  } catch (error) {
    console.error("Error al traer productos:", error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const productRef = doc(productsRef, id);
    const snapshot = await getDoc(productRef);

    if (!snapshot.exists()) {
      return null;
    }

    return { id: snapshot.id, ...snapshot.data() };
  } catch (error) {
    console.error("Error al traer producto por ID:", error);
    throw error;
  }
};

export const getByCategory = async (category) => {
  try {
    const cleanCategory = typeof category === "string" ? category.trim() : "";
    const queryRef = cleanCategory
      ? query(productsRef, where("category", "==", cleanCategory))
      : productsRef;

    const snapshot = await getDocs(queryRef);
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
  } catch (error) {
    console.error("Error al filtrar productos:", error);
    throw error;
  }
};

export const createProduct = async (productData) => {
  const { isValid, errors, sanitizedProduct } = validateProduct(productData);

  if (!isValid) {
    const validationError = new Error("Datos de producto inválidos.");
    validationError.validationErrors = errors;
    throw validationError;
  }

  try {
    const docRef = await addDoc(productsRef, sanitizedProduct);
    return docRef.id;
  } catch (error) {
    console.error("Error al crear producto:", error);
    throw error;
  }
};