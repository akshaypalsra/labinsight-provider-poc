import ChatSidebar from './components/ChatSidebar';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';

export default function App() {
  return (
    <div className="h-screen flex">
      <ChatSidebar />
      <div className="flex flex-col flex-1">
        <ChatWindow />
        <ChatInput />
      </div>
    </div>
  );
}
