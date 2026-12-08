import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        setNotFound(false);

        const response = await fetch('/productos.json');
        if (!response.ok) {
          throw new Error('Error al cargar los datos del producto.');
        }

        const data = await response.json();
        const foundProduct = data.find((item) => String(item.id) === String(id));

        if (!foundProduct) {
          setNotFound(true);
        } else {
          setProduct(foundProduct);
        }
      } catch (err) {
        console.error(err);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetail();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading) {
    return <p style={{ padding: '2rem 0' }}>Cargando detalle del producto...</p>;
  }

  if (notFound || !product) {
    return (
      <section style={{ padding: '2rem 0' }}>
        <h2>Producto no encontrado</h2>
        <p style={{ margin: '0.75rem 0 1.5rem', color: '#475569' }}>
          No existe un producto con el identificador solicitado.
        </p>
        <Link to="/productos" style={{ color: '#0284c7', fontWeight: 600 }}>
          Volver a productos
        </Link>
      </section>
    );
  }

  const formattedPrice = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(product.price);

  return (
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
        padding: '2rem 0',
        alignItems: 'center'
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: '100%',
          maxHeight: '360px',
          objectFit: 'cover',
          borderRadius: '12px',
          border: '1px solid #e2e8f0'
        }}
      />

      <div>
        <span
          style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            color: '#0284c7'
          }}
        >
          {product.category}
        </span>
        <h2 style={{ fontSize: '2rem', margin: '0.5rem 0 1rem', color: '#0f172a' }}>
          {product.title}
        </h2>
        <p style={{ color: '#475569', lineHeight: '1.6', marginBottom: '1.5rem' }}>
          {product.description}
        </p>
        <p style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem' }}>
          {formattedPrice}
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            onClick={handleAddToCart}
            style={{
              backgroundColor: '#0284c7',
              color: '#ffffff',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {added ? '¡Agregado al carrito!' : 'Agregar al carrito'}
          </button>

          <Link to="/productos" style={{ color: '#334155', fontWeight: 500 }}>
            ← Volver al catálogo
          </Link>
        </div>
      </div>
    </section>
  );
};