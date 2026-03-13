import { useState, useEffect } from "react";
import type { Product } from "../interfaces/Product";
import type { ProductFormData } from "../interfaces/ProductFormData";

const API_URL = "https://api.escuelajs.co/api/v1/products";

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // GET - Obtener todos los productos
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}?offset=0&limit=20`);
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError("Error al cargar los productos");
    } finally {
      setLoading(false);
    }
  };

  // POST - Crear producto
  const createProduct = async (formData: ProductFormData) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const newProduct = await response.json();
    setProducts((prev) => [newProduct, ...prev]);
  };

  // PUT - Editar producto
  const updateProduct = async (id: number, formData: ProductFormData) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const updated = await response.json();
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? updated : p))
    );
  };

  // DELETE - Eliminar producto
  const deleteProduct = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    createProduct,
    updateProduct,
    deleteProduct,
  };
};