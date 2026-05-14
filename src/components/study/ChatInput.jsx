import { useState } from 'react';
import { useStudy } from '../../context/StudyContext';
import { Modal } from '../shared/Modal';

export const ChatInput = () => {
  const { sendUserMessage, isLoading, clearHistory, messages } = useStudy();
  const [input, setInput] = useState('');
  const [showClearModal, setShowClearModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendUserMessage(input.trim());
      setInput('');
    }
  };

  const handleClear = () => {
    if (messages.length > 0) {
      setShowClearModal(true);
    }
  };

  const confirmClear = () => {
    clearHistory();
  };

  return (
    <>
      <div className="chat-input-container">
        <div className="chat-input-wrapper">
          <form onSubmit={handleSubmit} className="chat-form">
            <div className="textarea-wrapper">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Ketik pertanyaan Anda..."
                rows={2}
                disabled={isLoading}
                className="chat-textarea"
                onFocus={e => e.target.style.borderColor = 'var(--blue-400)'}
                onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
              />
            </div>

            <div className="button-group">
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="btn btn-primary send-btn"
                style={{
                  opacity: input.trim() && !isLoading ? 1 : 0.5,
                  cursor: input.trim() && !isLoading ? 'pointer' : 'not-allowed',
                }}
              >
                {isLoading ? (
                  <div className="animate-pulse-blue" style={{ width: '18px', height: '18px', background: 'var(--white)', borderRadius: '50%' }} />
                ) : (
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M1 9h16M11 3l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={handleClear}
                title="Hapus riwayat"
                className="clear-btn"
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--gray-400)';
                  e.currentTarget.style.color = 'var(--gray-700)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--gray-200)';
                  e.currentTarget.style.color = 'var(--gray-500)';
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 4h12M5 4V3h6v1M3 4l.7 9h8.6l.7-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </form>

          <div className="chat-info">
            {isLoading ? (
              <span className="loading-text animate-pulse-blue">
                AI sedang mengetik...
              </span>
            ) : (
              <span className="hint-text">
                Enter untuk kirim
              </span>
            )}
            <span className="message-count">
              {messages.length} pesan
            </span>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={confirmClear}
        title="Hapus Semua Riwayat?"
        message="Semua pesan dalam chat ini akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan."
      />
    </>
  );
};
