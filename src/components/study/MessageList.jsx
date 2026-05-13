import { useEffect, useRef } from 'react';
import { useStudy } from '../../context/StudyContext';

export const MessageList = () => {
  const { messages, isLoading, subject, mode } = useStudy();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        gap: '20px',
        padding: '40px',
      }}>
        <div style={{
          width: '64px', height: '64px',
          background: 'linear-gradient(135deg, var(--blue-600), var(--blue-700))',
          borderRadius: '16px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--white)',
          marginBottom: '8px',
        }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M28 20a2 2 0 0 1-2 2H10l-6 6V8a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div style={{ textAlign: 'center' }}>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '20px',
            fontWeight: '600',
            color: 'var(--gray-900)',
            marginBottom: '8px',
          }}>
            Siap belajar <span style={{ color: 'var(--blue-600)' }}>{subject}</span>
          </p>
          <p style={{
            fontSize: '14px',
            color: 'var(--gray-600)',
          }}>
            Mode: <span style={{ fontWeight: '600', color: 'var(--gray-700)', textTransform: 'capitalize' }}>{mode}</span>
            {' '}· Ketik pertanyaan untuk memulai
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {messages.map((message, index) => (
        <div
          key={index}
          className="animate-fade-in"
          style={{
            display: 'flex',
            justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
            gap: '10px',
          }}
        >
          {message.role === 'assistant' && (
            <div style={{
              width: '32px', height: '32px',
              background: 'linear-gradient(135deg, var(--blue-600), var(--blue-700))',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', fontWeight: '700',
              color: 'var(--white)',
              fontFamily: 'var(--font-display)',
              flexShrink: 0,
            }}>S</div>
          )}

          <div style={{
            maxWidth: '680px',
            padding: '12px 16px',
            background: message.role === 'user' ? 'var(--blue-600)' : 'var(--gray-100)',
            color: message.role === 'user' ? 'var(--white)' : 'var(--gray-800)',
            borderRadius: message.role === 'user' ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
            fontSize: '14px',
            lineHeight: '1.7',
            fontWeight: message.role === 'user' ? '500' : '400',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}>
            {message.content}
          </div>
        </div>
      ))}

      {isLoading && messages[messages.length - 1]?.role === 'assistant' && messages[messages.length - 1]?.content === '' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px',
            background: 'linear-gradient(135deg, var(--blue-600), var(--blue-700))',
            borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', fontWeight: '700',
            color: 'var(--white)',
            fontFamily: 'var(--font-display)',
            flexShrink: 0,
          }}>S</div>
          <div style={{
            background: 'var(--gray-100)',
            padding: '14px 18px',
            borderRadius: '12px 12px 12px 4px',
            display: 'flex', gap: '6px', alignItems: 'center',
          }}>
            <div className="typing-dot" />
            <div className="typing-dot" />
            <div className="typing-dot" />
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
};
