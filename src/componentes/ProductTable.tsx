import type { Product } from "../interfaces/Product";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const ProductTable = ({ products, onEdit, onDelete }: Props) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400 text-lg">
        No hay productos registrados.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg shadow">
      <table className="min-w-full bg-white text-sm">

        {/* Encabezados */}
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-3 text-left">#</th>
            <th className="px-4 py-3 text-left">Imagen</th>
            <th className="px-4 py-3 text-left">Título</th>
            <th className="px-4 py-3 text-left">Categoría</th>
            <th className="px-4 py-3 text-left">Precio</th>
            <th className="px-4 py-3 text-left">Descripción</th>
            <th className="px-4 py-3 text-center">Acciones</th>
          </tr>
        </thead>

        {/* Filas */}
        <tbody>
          {products.map((product, index) => (
            <tr
              key={product.id}
              className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
            >
              {/* Número */}
              <td className="px-4 py-3 text-gray-500">{index + 1}</td>

              {/* Imagen */}
              <td className="px-4 py-3">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-14 h-14 object-cover rounded-lg border"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://placehold.co/600x400";
                  }}
                />
              </td>

              {/* Título */}
              <td className="px-4 py-3 font-medium text-gray-800">
                {product.title}
              </td>

              {/* Categoría */}
              <td className="px-4 py-3">
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                  {product.category.name}
                </span>
              </td>

              {/* Precio */}
              <td className="px-4 py-3 text-green-600 font-semibold">
                ${product.price}
              </td>

              {/* Descripción */}
              <td className="px-4 py-3 text-gray-500 max-w-xs truncate">
                {product.description}
              </td>

              {/* Acciones */}
              <td className="px-4 py-3">
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => onEdit(product)}
                    className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white text-xs font-medium rounded-lg transition"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-xs font-medium rounded-lg transition"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default ProductTable;