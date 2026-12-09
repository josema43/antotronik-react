import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { Item } from '../Item/Item';
import './ItemListContainer.css';

export const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const productsRef = collection(db, 'productos');
        const snapshot = await getDocs(productsRef);

        const data = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));

        setProducts(data);
      } catch (err) {
        setError(err.message || 'No se pudo cargar el catálogo de productos.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section id="productos" className="item-list-container">
      {greeting && <h2 className="catalog-title">{greeting}</h2>}

      {loading && <p className="status-message">Cargando productos...</p>}

      {error && <p className="status-message error-message">Error: {error}</p>}

      {!loading && !error && (
        <div className="items-grid">
          {products.map((product) => (
            <Item
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              category={product.category}
              description={product.description}
              image={product.image}
            />
          ))}
        </div>
      )}
    </section>
  );
};