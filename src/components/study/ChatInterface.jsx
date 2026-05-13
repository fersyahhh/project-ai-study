import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';

export const ChatInterface = () => {
  return (
    <div className="flex flex-col h-[calc(100vh-280px)]">
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <MessageList />
      </div>
      <ChatInput />
    </div>
  );
};
