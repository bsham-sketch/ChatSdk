function ProductCard({ product }) {
  return (
    <div className="border p-2 rounded mb-2">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-24 object-cover"
      />

      <div className="font-semibold text-sm">
        {product.title}
      </div>

      <div className="text-blue-600 font-bold">
        ${product.price}
      </div>
    </div>
  );
}

export default ProductCard;