import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config"; // Ajustá los "../" según dónde ubiques el archivo
import "./ProductForm.css";

export const ProductForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    imageUrl: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.price || !formData.category.trim()) {
      setError("Completá al menos nombre, precio y categoría.");
      return;
    }

    try {
      setLoading(true);

      const newProduct = {
        name: formData.name.trim(),
        price: Number(formData.price),
        category: formData.category.trim(),
        stock: formData.stock ? Number(formData.stock) : 0,
        description: formData.description.trim(),
        image: formData.imageUrl.trim() || "https://via.placeholder.com/300",
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "products"), newProduct);

      // Redirige a ProductSuccess pasando el ID recién creado en Firestore
      navigate(`/admin/products/success/${docRef.id}`);
    } catch (err) {
      console.error("Error al guardar producto:", err);
      setError("No se pudo guardar el producto. Revisá la consola o tus permisos de Firestore.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="product-form-container">
      <div className="product-form-header">
        <h2>Cargar nuevo producto</h2>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => navigate("/admin")}
        >
          ← Volver al panel
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="name">Nombre del producto *</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Ej: Auriculares inalámbricos"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Precio ($) *</label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="15000"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock</label>
            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              placeholder="10"
              value={formData.stock}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="category">Categoría *</label>
          <input
            id="category"
            name="category"
            type="text"
            placeholder="Ej: Audio, Periféricos, Accesorios"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">URL de la imagen</label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            placeholder="https://..."
            value={formData.imageUrl}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Detalles técnicos, características principales..."
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Guardando..." : "Guardar producto"}
        </button>
      </form>
    </section>
  );
};