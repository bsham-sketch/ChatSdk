import axios from "axios";

function ImageUpload({ setMessages, setProducts }) {

  const handleImage = async () => {
    const res = await axios.get("https://dummyjson.com/products?limit=100");

    const allProducts = res.data.products;

    // shuffle products to simulate visual similarity
    const shuffled = [...allProducts].sort(() => 0.5 - Math.random());

    const similarProducts = shuffled.slice(0, 4);

    setMessages(prev => [...prev, "Showing visually similar products"]);
    setProducts(similarProducts);
  };

  return (
    <button
      onClick={handleImage}
      className="bg-purple-500 text-white px-3 py-1 rounded mb-2"
    >
      Upload Image
    </button>
  );
}

export default ImageUpload;