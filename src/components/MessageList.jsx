import ProductCard from "./ProductCard";

function MessageList({ messages, products }) {
  return (
    <div className="flex-1 p-3 overflow-y-auto h-80">
      {messages.map((msg, index) => (
        <div key={index} className="mb-2">
          <div className="bg-gray-200 p-2 rounded">{msg}</div>
        </div>
      ))}

      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default MessageList;