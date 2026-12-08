import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const CartPage = () => {
  const { cart, addToCart, decreaseQuantity, removeFromCart, clearCart, totalPrice } = useCart();

  const formatMoney = (amount) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(amount);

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
            fontWeight: 600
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
              flexWrap: 'wrap'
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
                  fontWeight: 600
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
                  fontWeight: 600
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
                  fontWeight: 500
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
          gap: '1rem'
        }}
      >
        <p style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0 }}>
          Total: {formatMoney(totalPrice)}
        </p>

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
            fontWeight: 500
          }}
        >
          Vaciar carrito
        </button>
      </div>
    </section>
  );
};