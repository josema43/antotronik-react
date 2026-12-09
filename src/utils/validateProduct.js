export const validateProduct = (product = {}) => {
  const errors = {};

  const title = typeof product.title === 'string' ? product.title.trim() : '';
  const price = Number(product.price);
  const category = typeof product.category === 'string' ? product.category.trim() : '';
  const description = typeof product.description === 'string' ? product.description.trim() : '';
  const image = typeof product.image === 'string' ? product.image.trim() : '';
  const stock =
    product.stock === undefined || product.stock === '' ? 0 : Number(product.stock);

  if (!title) {
    errors.title = 'El nombre del producto es obligatorio.';
  } else if (title.length < 3) {
    errors.title = 'El nombre debe tener al menos 3 caracteres.';
  }

  if (product.price === '' || product.price === null || product.price === undefined) {
    errors.price = 'El precio es obligatorio.';
  } else if (Number.isNaN(price) || price <= 0) {
    errors.price = 'El precio debe ser un número mayor a 0.';
  }

  if (!category) {
    errors.category = 'La categoría es obligatoria.';
  }

  if (!description) {
    errors.description = 'La descripción es obligatoria.';
  } else if (description.length < 10) {
    errors.description = 'La descripción debe tener al menos 10 caracteres.';
  }

  if (image && !/^https?:\/\/.+/i.test(image) && !image.startsWith('/')) {
    errors.image = 'Ingresá una URL válida (http/https) o una ruta local que empiece con /.';
  }

  if (Number.isNaN(stock) || stock < 0 || !Number.isInteger(stock)) {
    errors.stock = 'El stock debe ser un número entero mayor o igual a 0.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitizedProduct: {
      title,
      price,
      category,
      description,
      image,
      stock,
    },
  };
};