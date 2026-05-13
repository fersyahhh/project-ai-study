import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';

export const ChatInterface = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 200px)',
      background: 'var(--white)',
    }}>
      <div style={{ flex: 1, overflowY: 'auto', background: 'var(--gray-50)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', height: '100%' }}>
          <MessageList />
        </div>
      </div>
      <ChatInput />
    </div>
  );
};
