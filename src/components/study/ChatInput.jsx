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
      <div style={{
        background: 'var(--white)',
        borderTop: '1px solid var(--gray-200)',
        padding: '16px 24px 20px',
        boxShadow: '0 -2px 8px rgba(0,0,0,0.04)',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', alignItems: 'stretch' }}>
            <div style={{ flex: 1, position: 'relative', display: 'flex' }}>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Ketik pertanyaan Anda... (Enter untuk kirim, Shift+Enter untuk baris baru)"
                rows={2}
                disabled={isLoading}
                style={{
                  width: '100%',
                  background: 'var(--gray-50)',
                  border: '2px solid var(--gray-200)',
                  color: 'var(--gray-900)',
                  padding: '12px 16px',
                  fontSize: '14px',
                  fontFamily: 'var(--font-body)',
                  lineHeight: '1.6',
                  resize: 'none',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  borderRadius: '8px',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--blue-400)'}
                onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="btn btn-primary"
                style={{
                  width: '48px', height: '48px',
                  padding: '0',
                  justifyContent: 'center',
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
                style={{
                  width: '48px', height: '48px',
                  background: 'transparent',
                  color: 'var(--gray-500)',
                  border: '2px solid var(--gray-200)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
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

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '8px',
          }}>
            {isLoading ? (
              <span style={{
                fontSize: '12px',
                color: 'var(--blue-600)',
                fontWeight: '500',
              }} className="animate-pulse-blue">
                AI sedang mengetik...
              </span>
            ) : (
              <span style={{ fontSize: '12px', color: 'var(--gray-500)' }}>
                Enter untuk kirim
              </span>
            )}
            <span style={{ fontSize: '12px', color: 'var(--gray-500)' }}>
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
