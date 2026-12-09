import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useCart } from '../context/CartContext';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const formatMoney = (amount) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0,
    }).format(amount);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const docRef = doc(db, 'productos', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error('Error al cargar detalle:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
  };

  if (loading) {
    return (
      <section style={{ padding: '3rem 0', textAlign: 'center' }}>
        <p style={{ color: '#475569' }}>Cargando producto...</p>
      </section>
    );
  }

  if (!product) {
    return (
      <section style={{ padding: '3rem 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
          Producto no encontrado
        </h2>
        <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
          El producto que buscás no existe o fue dado de baja.
        </p>
        <Link
          to="/productos"
          style={{
            display: 'inline-block',
            backgroundColor: '#0284c7',
            color: '#ffffff',
            textDecoration: 'none',
            padding: '0.65rem 1.35rem',
            borderRadius: '8px',
            fontWeight: 600,
          }}
        >
          Volver al catálogo
        </Link>
      </section>
    );
  }

  return (
    <section style={{ padding: '2rem 0' }}>
      <Link
        to="/productos"
        style={{
          display: 'inline-block',
          marginBottom: '1.25rem',
          color: '#0284c7',
          textDecoration: 'none',
          fontWeight: 600,
        }}
      >
        ← Volver a productos
      </Link>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '1.75rem',
          alignItems: 'center',
        }}
      >
        {product.image && (
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: '100%',
              maxHeight: '360px',
              objectFit: 'contain',
              borderRadius: '8px',
            }}
          />
        )}

        <div>
          {product.category && (
            <span
              style={{
                display: 'inline-block',
                backgroundColor: '#e0f2fe',
                color: '#0369a1',
                fontSize: '0.8rem',
                fontWeight: 600,
                padding: '0.25rem 0.65rem',
                borderRadius: '999px',
                marginBottom: '0.75rem',
                textTransform: 'capitalize',
              }}
            >
              {product.category}
            </span>
          )}

          <h2 style={{ fontSize: '1.85rem', margin: '0 0 0.75rem' }}>
            {product.title}
          </h2>

          <p style={{ color: '#475569', lineHeight: 1.6, marginBottom: '1.25rem' }}>
            {product.description}
          </p>

          <p style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '1.5rem' }}>
            {formatMoney(product.price)}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#f8fafc',
                cursor: 'pointer',
                fontWeight: 700,
              }}
            >
              -
            </button>

            <span style={{ fontWeight: 600, minWidth: '1.75rem', textAlign: 'center' }}>
              {quantity}
            </span>

            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#f8fafc',
                cursor: 'pointer',
                fontWeight: 700,
              }}
            >
              +
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              style={{
                backgroundColor: '#0284c7',
                color: '#ffffff',
                border: 'none',
                padding: '0.7rem 1.4rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Agregar al carrito
            </button>

            {added && (
              <Link
                to="/carrito"
                style={{
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  textDecoration: 'none',
                  padding: '0.7rem 1.25rem',
                  borderRadius: '8px',
                  fontWeight: 600,
                }}
              >
                Ir al carrito
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};