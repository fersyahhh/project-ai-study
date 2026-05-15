import { useStudy } from '../../context/StudyContext';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import Quiz from './Quiz';

export const ChatInterface = () => {
  const { mode } = useStudy();

  if (mode === 'quiz') {
    return <Quiz />;
  }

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
