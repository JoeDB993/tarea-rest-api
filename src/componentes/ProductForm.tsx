import { useState, useEffect } from "react";
import type { Product } from "../interfaces/Product";
import type { ProductFormData } from "../interfaces/ProductFormData";

interface Props {
  productToEdit?: Product | null;
  onSubmit: (formData: ProductFormData) => void;
  onCancel: () => void;
}

const initialForm: ProductFormData = {
  title: "",
  price: 0,
  description: "",
  categoryId: 1,
  images: ["https://placehold.co/600x400"],
};

const ProductForm = ({ productToEdit, onSubmit, onCancel }: Props) => {
  const [form, setForm] = useState<ProductFormData>(initialForm);
  const [errors, setErrors] = useState<Partial<ProductFormData>>({});

  // Si viene un producto a editar, llenamos el formulario
  useEffect(() => {
    if (productToEdit) {
      setForm({
        title: productToEdit.title,
        price: productToEdit.price,
        description: productToEdit.description,
        categoryId: productToEdit.category.id,
        images: productToEdit.images,
      });
    } else {
      setForm(initialForm);
    }
  }, [productToEdit]);

  const validate = (): boolean => {
    const newErrors: Partial<ProductFormData> = {};

    if (!form.title.trim()) newErrors.title = "El título es obligatorio";
    if (form.price <= 0) newErrors.price = "El precio debe ser mayor a 0";
    if (!form.description.trim()) newErrors.description = "La descripción es obligatoria";
    if (form.categoryId <= 0) newErrors.categoryId = "La categoría es obligatoria";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "price" || name === "categoryId" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">

      {/* Título */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Título
        </label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Nombre del producto"
        />
        {errors.title && (
          <p className="text-red-500 text-xs mt-1">{errors.title}</p>
        )}
      </div>

      {/* Precio */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Precio
        </label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="0"
        />
        {errors.price && (
          <p className="text-red-500 text-xs mt-1">{errors.price}</p>
        )}
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Descripción
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Descripción del producto"
        />
        {errors.description && (
          <p className="text-red-500 text-xs mt-1">{errors.description}</p>
        )}
      </div>

      {/* Categoría */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Categoría
        </label>
        <select
          name="categoryId"
          value={form.categoryId}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value={1}>Clothes</option>
          <option value={2}>Electronics</option>
          <option value={3}>Furniture</option>
          <option value={4}>Shoes</option>
          <option value={5}>Others</option>
        </select>
        {errors.categoryId && (
          <p className="text-red-500 text-xs mt-1">{errors.categoryId}</p>
        )}
      </div>

      {/* Botones */}
      <div className="flex gap-3 justify-end mt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          {productToEdit ? "Guardar cambios" : "Crear producto"}
        </button>
      </div>

    </form>
  );
};

export default ProductForm;