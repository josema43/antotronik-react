import { useState } from 'react';
import { Link } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useCart } from '../context/CartContext';

export const CartPage = () => {
  const { cart, addToCart, decreaseQuantity, removeFromCart, clearCart, totalPrice } = useCart();

  const [showCheckout, setShowCheckout] = useState(false);
  const [buyer, setBuyer] = useState({
    name: '',
    phone: '',
    email: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [orderError, setOrderError] = useState(null);

  const formatMoney = (amount) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0,
    }).format(amount);

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setOrderError(null);

    try {
      const orderData = {
        buyer: {
          name: buyer.name.trim(),
          phone: buyer.phone.trim(),
          email: buyer.email.trim(),
        },
        items: cart.map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
        })),
        total: totalPrice,
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, 'orders'), orderData);
      setOrderId(docRef.id);
      setShowCheckout(false);
      setBuyer({ name: '', phone: '', email: '' });
      clearCart();
    } catch (error) {
      console.error('Error al finalizar la compra:', error);
      setOrderError('No se pudo registrar la orden. Intentá nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <section style={{ padding: '3rem 0', textAlign: 'center' }}>
        <div
          style={{
            maxWidth: '520px',
            margin: '0 auto',
            backgroundColor: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '2rem',
          }}
        >
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem', color: '#0f172a' }}>
            ¡Gracias por tu compra!
          </h2>
          <p style={{ color: '#475569', marginBottom: '1rem' }}>
            Tu pedido en <strong>Antotronik</strong> fue registrado correctamente.
          </p>
          <p style={{ marginBottom: '1.75rem', fontSize: '1rem' }}>
            Código de orden: <strong>{orderId}</strong>
          </p>
          <Link
            to="/productos"
            style={{
              display: 'inline-block',
              backgroundColor: '#0284c7',
              color: '#ffffff',
              textDecoration: 'none',
              padding: '0.7rem 1.4rem',
              borderRadius: '8px',
              fontWeight: 600,
            }}
          >
            Seguir comprando
          </Link>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section style={{ padding: '3rem 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
          Tu carrito está vacío
        </h2>
        <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
          Agregá productos desde el catálogo para verlos aquí.
        </p>
        <Link
          to="/productos"
          style={{
            display: 'inline-block',
            backgroundColor: '#0284c7',
            color: '#ffffff',
            textDecoration: 'none',
            padding: '0.7rem 1.4rem',
            borderRadius: '8px',
            fontWeight: 600,
          }}
        >
          Ir a productos
        </Link>
      </section>
    );
  }

  return (
    <section style={{ padding: '2rem 0' }}>
      <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>
        Carrito de compras
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              padding: '1rem',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{item.title}</h3>
              <p style={{ margin: '0.25rem 0 0', color: '#475569', fontSize: '0.9rem' }}>
                Precio unitario: {formatMoney(item.price)}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => decreaseQuantity(item.id)}
                style={{
                  padding: '0.25rem 0.6rem',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                -
              </button>
              <span style={{ fontWeight: 600, minWidth: '1.5rem', textAlign: 'center' }}>
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => addToCart(item, 1)}
                style={{
                  padding: '0.25rem 0.6rem',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                +
              </button>

              <strong style={{ marginLeft: '0.5rem' }}>
                {formatMoney(item.price * item.quantity)}
              </strong>

              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                style={{
                  backgroundColor: '#fee2e2',
                  color: '#b91c1c',
                  border: '1px solid #fecaca',
                  padding: '0.4rem 0.75rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
              >
                Quitar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '1rem',
          borderTop: '1px solid #cbd5e1',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <p style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0 }}>
          Total: {formatMoney(totalPrice)}
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={clearCart}
            style={{
              backgroundColor: '#0f172a',
              color: '#ffffff',
              border: 'none',
              padding: '0.65rem 1.25rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Vaciar carrito
          </button>

          <button
            type="button"
            onClick={() => setShowCheckout((prev) => !prev)}
            style={{
              backgroundColor: '#0284c7',
              color: '#ffffff',
              border: 'none',
              padding: '0.65rem 1.35rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Finalizar compra
          </button>
        </div>
      </div>

      {showCheckout && (
        <form
          onSubmit={handleCheckoutSubmit}
          style={{
            marginTop: '1.5rem',
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem',
            maxWidth: '480px',
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Datos para finalizar la compra</h3>

          <input
            type="text"
            placeholder="Nombre y apellido"
            value={buyer.name}
            onChange={(e) => setBuyer({ ...buyer, name: e.target.value })}
            required
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              fontSize: '0.95rem',
            }}
          />

          <input
            type="tel"
            placeholder="Teléfono"
            value={buyer.phone}
            onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })}
            required
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              fontSize: '0.95rem',
            }}
          />

          <input
            type="email"
            placeholder="Correo electrónico"
            value={buyer.email}
            onChange={(e) => setBuyer({ ...buyer, email: e.target.value })}
            required
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              fontSize: '0.95rem',
            }}
          />

          {orderError && (
            <p style={{ margin: 0, color: '#b91c1c', fontSize: '0.9rem' }}>{orderError}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              backgroundColor: '#16a34a',
              color: '#ffffff',
              border: 'none',
              padding: '0.7rem 1.25rem',
              borderRadius: '8px',
              cursor: submitting ? 'not-allowed' : 'pointer',
              fontWeight: 600,
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting ? 'Generando orden...' : 'Confirmar compra'}
          </button>
        </form>
      )}
    </section>
  );
};