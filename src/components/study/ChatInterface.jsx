import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';

export const ChatInterface = () => {
  return (
    <div className="chat-interface">
      <div className="message-container">
        <div className="message-wrapper">
          <MessageList />
        </div>
      </div>
      <ChatInput />
    </div>
  );
};
