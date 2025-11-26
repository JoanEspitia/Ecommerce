function ProductCard({ product, addToCart }) {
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
        <h3 className="text-lg font-bold text-gray-800 mt-2">{product.name}</h3>
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-gray-900">${product.price}</span>
          <button 
            onClick={() => addToCart(product)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}
export default ProductCard;