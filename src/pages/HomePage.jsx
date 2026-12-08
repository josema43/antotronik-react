import { Link } from 'react-router-dom';

export const HomePage = () => {
  return (
    <section style={{ padding: '3rem 1rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem', color: '#0f172a' }}>
        Bienvenido a Antotronik
      </h2>
      <p
        style={{
          maxWidth: '640px',
          margin: '0 auto 2rem',
          lineHeight: '1.6',
          color: '#475569'
        }}
      >
        Explorá nuestro catálogo de equipamiento y tecnología, consultá el detalle de cada producto y armá tu carrito de compras.
      </p>
      <Link
        to="/productos"
        style={{
          display: 'inline-block',
          backgroundColor: '#0284c7',
          color: '#ffffff',
          textDecoration: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '8px',
          fontWeight: 600
        }}
      >
        Ver productos
      </Link>
    </section>
  );
};
