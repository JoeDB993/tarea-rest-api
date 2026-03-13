import { useState } from "react";
import Swal from "sweetalert2";
import { useProducts } from "../hooks/useProduct";
import ProductTable from "./ProductTable";
import ProductForm from "./ProductForm";
import type { Product } from "../interfaces/Product";
import type { ProductFormData } from "../interfaces/ProductFormData";

const ProductManager = () => {
  const { products, loading, error, createProduct, updateProduct, deleteProduct } = useProducts();
  const [showForm, setShowForm] = useState<boolean>(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  const handleNewProduct = () => {
    setProductToEdit(null);
    setShowForm(true);
  };

  const handleEdit = (product: Product) => {
    setProductToEdit(product);
    setShowForm(true);
  };

  const handleCancel = () => {
    setProductToEdit(null);
    setShowForm(false);
  };

  const handleSubmit = async (formData: ProductFormData) => {
    try {
      if (productToEdit) {
        await updateProduct(productToEdit.id, formData);
        Swal.fire({
          icon: "success",
          title: "¡Actualizado!",
          text: "El producto fue actualizado correctamente.",
          confirmButtonColor: "#2563eb",
        });
      } else {
        await createProduct(formData);
        Swal.fire({
          icon: "success",
          title: "¡Creado!",
          text: "El producto fue creado correctamente.",
          confirmButtonColor: "#2563eb",
        });
      }
      setShowForm(false);
      setProductToEdit(null);
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ocurrió un error al guardar el producto.",
        confirmButtonColor: "#2563eb",
      });
    }
  };

  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer.",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
    });

    if (result.isConfirmed) {
      try {
        await deleteProduct(id);
        Swal.fire({
          icon: "success",
          title: "¡Eliminado!",
          text: "El producto fue eliminado correctamente.",
          confirmButtonColor: "#2563eb",
        });
      } catch {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Ocurrió un error al eliminar el producto.",
          confirmButtonColor: "#2563eb",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-blue-600 text-white px-6 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">
            🛍️ Gestión de Productos
          </h1>
          <button
            onClick={handleNewProduct}
            className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-blue-50 transition"
          >
            + Nuevo Producto
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Formulario */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              {productToEdit ? "Editar Producto" : "Nuevo Producto"}
            </h2>
            <ProductForm
              productToEdit={productToEdit}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          </div>
        )}

        {/* Carga y error */}
        {loading && (
          <div className="text-center py-10 text-blue-600 text-lg font-medium">
            Cargando productos...
          </div>
        )}

        {error && (
          <div className="text-center py-10 text-red-500 text-lg font-medium">
            {error}
          </div>
        )}

        {/* Tabla */}
        {!loading && !error && (
          <>
            <p className="text-gray-500 text-sm mb-3">
              {products.length} producto(s) encontrado(s)
            </p>
            <ProductTable
              products={products}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </>
        )}

      </main>
    </div>
  );
};

export default ProductManager;