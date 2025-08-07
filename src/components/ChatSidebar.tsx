export default function ChatSidebar() {
  return (
    <aside className="w-64 h-full bg-gray-900 text-white p-4 flex flex-col">
      <div className="text-xl font-bold mb-4">ChatGPT</div>
      <nav className="flex-1 overflow-y-auto space-y-2">
        <button className="w-full text-left px-3 py-2 bg-gray-800 rounded hover:bg-gray-700">
          New Chat
        </button>
        {/* Example chat history */}
        <div className="mt-4 space-y-1 text-sm text-gray-300">
          <div className="truncate hover:text-white cursor-pointer">🧠 React help</div>
          <div className="truncate hover:text-white cursor-pointer">📦 Redux example</div>
        </div>
      </nav>
    </aside>
  );
}
