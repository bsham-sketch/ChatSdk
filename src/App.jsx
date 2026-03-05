import ChatWidget from "./ChatWidget";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto">
          <h1 className="text-xl font-bold">Chat SDK</h1>
        </div>
      </nav>

      <main className="flex items-center justify-center h-[calc(100vh-64px)]">
        <h2 className="text-3xl font-semibold text-gray-700">Welcome to the Chat SDK</h2>
      </main>

      <ChatWidget />
    </div>
  );
}

export default App;