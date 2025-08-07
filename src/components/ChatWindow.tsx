

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

const messages: Message[] = [
  {
    id: 1,
    role: "user",
    content: "What is React?",
  },
  {
    id: 2,
    role: "assistant",
    content: "React is a JavaScript library for building user interfaces.",
  },
  {
    id: 3,
    role: "user",
    content: "Give me a code example.",
  },
];

export default function ChatWindow() {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-gray-100">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
        >
          <div className="flex max-w-2xl gap-3">
            {msg.role === "assistant" && (
              <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                A
              </div>
            )}
            <div
              className={`rounded-lg px-4 py-3 text-sm shadow ${
                msg.role === "user"
                  ? "bg-blue-600 text-white ml-auto"
                  : "bg-white text-gray-900"
              }`}
            >
              {msg.content}
            </div>
            {msg.role === "user" && (
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                U
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
