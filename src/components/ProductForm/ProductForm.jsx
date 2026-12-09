import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../../services/product";
import "./ProductForm.css";

export const ProductForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    image: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setFieldErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Seleccioná un archivo de imagen válido.");
      return;
    }

    setError("");
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const uploadToImgBB = async (file) => {
    const apiKey = import.meta.env.VITE_IMGBB_API_KEY;
    if (!apiKey) {
      throw new Error("Falta VITE_IMGBB_API_KEY en el archivo .env");
    }

    const body = new FormData();
    body.append("image", file);

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body,
    });

    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error?.message || "Error al subir la imagen.");
    }

    return data.data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});

    try {
      setLoading(true);

      let imageUrl = formData.image.trim();
      if (imageFile) {
        imageUrl = await uploadToImgBB(imageFile);
      }

      const newId = await createProduct({
        title: formData.title,
        price: formData.price,
        category: formData.category,
        stock: formData.stock,
        description: formData.description,
        image: imageUrl,
      });

      navigate(`/admin/products/success/${newId}`);
    } catch (err) {
      console.error("Error al guardar producto:", err);
      if (err.validationErrors) {
        setFieldErrors(err.validationErrors);
        setError("Revisá los campos marcados en el formulario.");
      } else {
        setError(err.message || "No se pudo guardar el producto.");
      }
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
          <label htmlFor="title">Nombre del producto *</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Ej: Auriculares inalámbricos"
            value={formData.title}
            onChange={handleChange}
            required
          />
          {fieldErrors.title && <small className="form-error">{fieldErrors.title}</small>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Precio ($) *</label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="15000"
              value={formData.price}
              onChange={handleChange}
              required
            />
            {fieldErrors.price && <small className="form-error">{fieldErrors.price}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock</label>
            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              step="1"
              placeholder="10"
              value={formData.stock}
              onChange={handleChange}
            />
            {fieldErrors.stock && <small className="form-error">{fieldErrors.stock}</small>}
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
          {fieldErrors.category && <small className="form-error">{fieldErrors.category}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="imageFile">Subir imagen desde tu PC</label>
          <input
            id="imageFile"
            name="imageFile"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Vista previa"
              style={{
                marginTop: "0.5rem",
                maxWidth: "180px",
                maxHeight: "180px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
          )}
          {fieldErrors.image && <small className="form-error">{fieldErrors.image}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Descripción * (mín. 10 caracteres)</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Detalles técnicos, características principales..."
            value={formData.description}
            onChange={handleChange}
            required
          />
          {fieldErrors.description && (
            <small className="form-error">{fieldErrors.description}</small>
          )}
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Guardando..." : "Guardar producto"}
        </button>
      </form>
    </section>
  );
};