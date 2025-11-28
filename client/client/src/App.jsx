// client/src/App.jsx
import { useState, useEffect, useMemo } from 'react';
import { AuthProvider} from './context/authContext';
import ProductCard from './components/ProductCard';
import { useAuth } from './context/AuthFile';
import AuthPage from './components/AuthPage';
import ProductForm from './components/ProductForm'; // <-- IMPORT AGREGADO

// Componente principal que usa el contexto de autenticación
function MainApp() {
  const { isAuthenticated, logout, user, loading } = useAuth();

  // Estados
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [editingProduct, setEditingProduct] = useState(null);

  // URL del backend
  const API_URL = import.meta.env.API_URL || 'http://localhost:4000/api/products';

  // Cargar productos solo si está autenticado
  useEffect(() => {
    if (isAuthenticated) {
      fetch(API_URL)
        .then(res => res.json())
        .then(data => setProducts(data))
        .catch(err => console.error("Error cargando productos:", err));
    }
  }, [isAuthenticated, API_URL]);

  // Helpers
  const getProductId = (product) => product._id || product.id;

  const addToCart = (product) => {
    const id = getProductId(product);
    setCart(prev => {
      const exists = prev[id];
      return {
        ...prev,
        [id]: exists
          ? { ...exists, quantity: exists.quantity + 1 }
          : { ...product, quantity: 1, id }
      };
    });
  };

  const removeFromCart = (product) => {
    const id = getProductId(product);
    setCart(prev => {
      const exists = prev[id];
      if (!exists) return prev;

      if (exists.quantity === 1) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }

      return {
        ...prev,
        [id]: { ...exists, quantity: exists.quantity - 1 }
      };
    });
  };

  const totalItems = useMemo(
    () => Object.values(cart).reduce((acc, item) => acc + (item.quantity || 0), 0),
    [cart]
  );

  // Loading
  if (loading) return <div className="text-center mt-20">Cargando...</div>;

  // Si no está autenticado -> Login
  if (!isAuthenticated) {
    return <AuthPage />;
  }

  // Si está autenticado -> Dashboard
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white shadow-sm p-4 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">KeyMarket Admin</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">Hola, {user?.email}</span>
            <button 
              onClick={logout} 
              className="text-sm text-red-500 hover:text-red-700 font-bold"
            >
              Cerrar Sesión
            </button>
            <button className="text-black font-bold relative">
              🛒 Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-6xl mx-auto p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Gestión de Productos
        </h2>

        {/* Formulario para crear/editar productos */}
        <ProductForm 
          editingProduct={editingProduct} 
          setEditingProduct={setEditingProduct} 
          setProducts={setProducts} 
        />

        {/* Lista de productos */}
        {products.length === 0 ? (
          <p className="text-center text-gray-500">Cargando productos...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(product => (
              <ProductCard
                key={product._id || product.id}
                product={product}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
                cart={cart}
                setEditingProduct={setEditingProduct}
                setProducts={setProducts} // <-- agregado para permitir eliminación desde ProductCard
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// Componente raíz que provee el contexto
function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;