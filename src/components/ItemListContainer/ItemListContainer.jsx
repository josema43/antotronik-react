import { useEffect, useState } from 'react';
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

        const response = await fetch('/productos.json');
        if (!response.ok) {
          throw new Error('No se pudo cargar el catálogo de productos.');
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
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