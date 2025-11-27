import { useState, useEffect, useMemo } from 'react';
import ProductCard from './components/ProductCard';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({}); // <-- usar objeto para mapear por id

  // URL del Backend (En local suele ser localhost:4000)
  // Cuando despliegues en Vercel, cambiarás esto por la URL de Render
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/products';

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error cargando productos:", err));
  }, [API_URL]);

  const getProductId = (product) => product._id || product.id;

  const addToCart = (product) => {
    const id = getProductId(product);
    setCart(prev => {
      const exists = prev[id];

      return {
        ...prev,
        [id]: exists
          ? { ...exists, quantity: exists.quantity + 1 }
          : { ...product, quantity: 1, id } // guardamos id como campo dentro del objeto si quieres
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

  // Total de items en el carrito para mostrar en el navbar
  const totalItems = useMemo(
    () => Object.values(cart).reduce((acc, item) => acc + (item.quantity || 0), 0),
    [cart]
  );

  return (
    <div className="min-h-screen">
      {/* Navbar Simple */}
      <nav className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">KeyMarket</h1>
          <div className="relative">
            <button className="text-white">
              🛒
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Grid de Productos */}
      <main className="max-w-6xl mx-auto p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Teclados Destacados
        </h2>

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
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;