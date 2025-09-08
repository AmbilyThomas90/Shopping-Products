export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl p-4 card-shadow">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-contain mb-4"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600">₹{product.price}</p>
      <span className="text-sm text-blue-600">{product.category}</span>
      <button className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
        Add to Cart 🛒
      </button>
    </div>
  );
}
