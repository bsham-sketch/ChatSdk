import axios from "axios";

function VoiceInput({ setMessages, setProducts }) {

  const startVoice = () => {
    const recognition =
      new window.webkitSpeechRecognition() || new window.SpeechRecognition();

    recognition.lang = "en-US";

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;

      // show voice text in chat
      setMessages(prev => [...prev, transcript]);

      try {
        const res = await axios.get(
          `https://dummyjson.com/products/search?q=${transcript}`
        );

        if (res.data.products.length > 0) {
          setProducts(res.data.products);
        } else {
          setMessages(prev => [...prev, "No products found"]);
          setProducts([]);
        }

      } catch (error) {
        console.error(error);
      }
    };

    recognition.start();
  };

  return (
    <button
      onClick={startVoice}
      className="bg-green-500 text-white px-3 py-1 rounded"
    >
      Speak
    </button>
  );
}

export default VoiceInput;