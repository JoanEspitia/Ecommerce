import { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // URL del Backend (En local suele ser localhost:4000)
  // Cuando despliegues en Vercel, cambiarás esto por la URL de Render
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/products';

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error cargando productos:", err));
  }, []);

 const addToCart = (product) => {
  setCart(prev => {
    const exists = prev[product.id];
    return {
      ...prev,
      [product.id]: exists
        ? { ...exists, quantity: exists.quantity + 1 }
        : { ...product, quantity: 1 }
    };
  });
};

const removeFromCart = (product) => {
  setCart(prev => {
    const exists = prev[product.id];
    if (!exists) return prev;

    if (exists.quantity === 1) {
      const updated = { ...prev };
      delete updated[product.id];
      return updated;
    }

    return {
      ...prev,
      [product.id]: { ...exists, quantity: exists.quantity - 1 }
    };
  });
};


  return (
    <div className="min-h-screen">
      {/* Navbar Simple */}
      <nav className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">KeyMarket</h1>
          <div className="text-gray-600 font-semibold">
            🛒 Carrito: <span className="text-indigo-600">{cart.length}</span>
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
                key={product.id}
                product={product} 
                cart={cart}
                addToCart={addToCart} 
                removeFromCart={removeFromCart}
          />

            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;