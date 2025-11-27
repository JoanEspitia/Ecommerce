function ProductCard({ product, cart = {}, addToCart, removeFromCart }) {
  // Cada producto puede venir con "id" o "_id"
  const productId = product?.id || product?._id;
  const quantity = cart?.[productId]?.quantity ?? 0;

  const handleAdd = () => addToCart?.(product);
  const handleRemove = () => removeFromCart?.(product);

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <span className="text-xs font-bold text-indigo-500 uppercase">
          {product.category}
        </span>

        <h3 className="text-lg font-bold text-gray-800 mt-2">
          {product.name}
        </h3>

        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-gray-900">${product.price}</span>

          {/* Cuando no hay unidades -> botón Agregar */}
          {quantity === 0 ? (
            <button 
              onClick={handleAdd}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              aria-label={`Agregar ${product.name} al carrito`}
            >
              Agregar
            </button>
          ) : (
            // Cuando hay unidades -> botones + y - (formato mantenido)
            <div className="flex items-center gap-2">
              <button 
                onClick={handleRemove}
                className="bg-red-600 hover:bg-red-700 text-white w-8 h-8 rounded-full text-lg flex items-center justify-center"
                aria-label={`Remover una unidad de ${product.name}`}
              >
                -
              </button>

              <span className="text-lg font-bold">{quantity}</span>

              <button 
                onClick={handleAdd}
                className="bg-green-600 hover:bg-green-700 text-white w-8 h-8 rounded-full text-lg flex items-center justify-center"
                aria-label={`Agregar una unidad de ${product.name}`}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;