import { useState } from "react";
import axios from "axios";

function TextInput({ setMessages, setProducts }) {

  const [text, setText] = useState("");

  const sendMessage = async () => {

    const res = await axios.get("https://dummyjson.com/products?limit=100");

    const allProducts = res.data.products;

    const query = text.toLowerCase();

    const filtered = allProducts.filter(product =>
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );

    if(filtered.length > 0){
      setProducts(filtered);
      setMessages(prev => [...prev, text, "Here are some products"]);
    } else {
      setProducts(allProducts.slice(0,5));
      setMessages(prev => [...prev, text, "Showing similar products"]);
    }

    setText("");
  };

  return (
    <div className="flex gap-2 mb-2">

      <input
        className="border p-2 flex-1 rounded"
        value={text}
        onChange={(e)=>setText(e.target.value)}
        placeholder="Search product..."
      />

      <button
        onClick={sendMessage}
        className="bg-blue-500 text-white px-3 rounded"
      >
        Send
      </button>

    </div>
  );
}

export default TextInput;