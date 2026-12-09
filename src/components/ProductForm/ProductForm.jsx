import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const ProductForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Acá luego conectamos validación + uploadImage + createProduct
    // y redirigimos a: navigate(`/admin/products/success/${createdId}`);
    console.log("Datos del producto:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h2>Cargar nuevo producto</h2>

      <div className="form-group">
        <label htmlFor="prod-name">Nombre</label>
        <input
          id="prod-name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="prod-price">Precio</label>
        <input
          id="prod-price"
          name="price"
          type="number"
          step="0.01"
          min="0"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="prod-category">Categoría</label>
        <input
          id="prod-category"
          name="category"
          type="text"
          value={formData.category}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="prod-description">Descripción</label>
        <textarea
          id="prod-description"
          name="description"
          rows="3"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn bg-primary">
        Guardar producto
      </button>
    </form>
  );
};