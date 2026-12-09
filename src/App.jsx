import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { Login } from './components/Login/Login';
import { Dashboard } from './components/adminComponents/Dashboard/Dashboard';
import { ProductForm } from './components/ProductForm/ProductForm';
import { ProductSuccess } from './components/adminComponents/ProductSuccess';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* Rutas públicas de la tienda */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/productos" element={<ProductsPage />} />
              <Route path="/productos/:id" element={<ProductDetailPage />} />
              <Route path="/carrito" element={<CartPage />} />
            </Route>

            {/* Atajo para que /login lleve a /admin/login */}
            <Route path="/login" element={<Navigate to="/admin/login" replace />} />

            {/* Rutas de administración */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route path="login" element={<Login />} />
              <Route
                index
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="products/new"
                element={
                  <ProtectedRoute>
                    <ProductForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="products/success/:id"
                element={
                  <ProtectedRoute>
                    <ProductSuccess />
                  </ProtectedRoute>
                }
              />
            </Route>

            {/* Cualquier ruta inexistente vuelve al inicio */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;