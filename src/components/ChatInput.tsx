import { useState } from "react";
import { PaperAirplaneIcon } from "@heroicons/react/24/solid";

export default function ChatInput() {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;
    console.log("Send:", message);
    setMessage("");
  };

  return (
    <div className=" left-0 right-0 bg-gray-100 z-10">
      <div className="max-w-4xl mx-auto px-4 pb-6">
        <div className="relative bg-white/90 backdrop-blur-md border border-gray-300 shadow-xl rounded-xl p-3 flex items-end gap-2">
          <textarea
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 resize-none border-none bg-transparent outline-none text-sm placeholder-gray-400"
          />
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className={`p-2 rounded-md text-white transition ${
              message.trim()
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            <PaperAirplaneIcon className="h-5 w-5 rotate-45" />
          </button>
        </div>
      </div>
    </div>
  );
}
