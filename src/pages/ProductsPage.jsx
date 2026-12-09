import { ItemListContainer } from '../components/ItemListContainer/ItemListContainer';
import { SeedProductsButton } from '../components/SeedProductsButton';

export const ProductsPage = () => {
  return (
    <>
      <SeedProductsButton />
      <ItemListContainer greeting="Todos los Productos" />
    </>
  );
};