import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

export const SeedProductsButton = () => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSeed = async () => {
    try {
      setLoading(true);
      setStatus('Cargando productos...');

      const response = await fetch('/productos.json');
      if (!response.ok) {
        throw new Error('No se pudo leer /productos.json');
      }

      const products = await response.json();
      const productsCollection = collection(db, 'productos');

      for (const item of products) {
        await addDoc(productsCollection, {
          title: item.title,
          price: Number(item.price),
          category: item.category,
          description: item.description,
          image: item.image,
          stock: Number(item.stock ?? 10)
        });
      }

      setStatus(`Listo: se cargaron ${products.length} productos en Firestore.`);
    } catch (error) {
      console.error(error);
      setStatus(`Error al cargar: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '1rem', border: '1px dashed #0284c7', borderRadius: '8px', margin: '1rem 0' }}>
      <button
        type="button"
        onClick={handleSeed}
        disabled={loading}
        style={{
          backgroundColor: '#0284c7',
          color: '#ffffff',
          border: 'none',
          padding: '0.6rem 1.2rem',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: 600
        }}
      >
        {loading ? 'Subiendo...' : 'Importar productos.json a Firestore'}
      </button>
      {status && <p style={{ marginTop: '0.5rem', fontWeight: 500 }}>{status}</p>}
    </div>
  );
};