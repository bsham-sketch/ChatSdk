import { useState } from "react";
import MessageList from "./components/MessageList";
import TextInput from "./components/TextInput";
import ImageUpload from "./components/ImageUpload";
import VoiceInput from "./components/VoiceInput";

function ChatWidget() {
  const [messages, setMessages] = useState([]);
  const [products, setProducts] = useState([]);

  return (
    <div className="fixed bottom-5 right-5 w-96 bg-white shadow-xl rounded-xl flex flex-col">
      <div className="bg-blue-600 text-white p-3 rounded-t-xl">
        Shopping Assistant
      </div>

      <MessageList messages={messages} products={products} />

      <div className="p-2 border-t">
        <TextInput setMessages={setMessages} setProducts={setProducts} />
        <ImageUpload setMessages={setMessages} setProducts={setProducts} />
        <VoiceInput setMessages={setMessages} />
      </div>
    </div>
  );
}

export default ChatWidget;