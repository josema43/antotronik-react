import { Link } from 'react-router-dom';
import './Item.css';

export const Item = ({ id, title, price, category, description, image }) => {
  const formattedPrice = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(price);

  return (
    <article className="item-card" data-product-id={id}>
      <img src={image} alt={title} className="item-image" />
      <div className="item-body">
        <span className="item-category">{category}</span>
        <h3 className="item-title">{title}</h3>
        <p className="item-description">{description}</p>
        <div className="item-footer">
          <span className="item-price">{formattedPrice}</span>
          <Link
            to={`/productos/${id}`}
            style={{
              textDecoration: 'none',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              padding: '0.45rem 0.85rem',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: 500
            }}
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
};