import { useState } from 'react';
import { MessageSquare, Plus, Trash2 } from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { Modal } from '../shared/Modal';

export const HistorySidebar = ({ isOpen, onToggle }) => {
  const { clearHistory, messages, chatSessions, currentSessionId, deleteSession } = useStudy();
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState(null);

  const handleNewChat = () => {
    if (messages.length > 0) {
      setShowNewChatModal(true);
    }
  };

  const confirmNewChat = () => {
    clearHistory();
  };

  const handleDeleteSession = (sessionId, e) => {
    e.stopPropagation();
    setSessionToDelete(sessionId);
  };

  const confirmDeleteSession = () => {
    if (sessionToDelete) {
      deleteSession(sessionToDelete);
      setSessionToDelete(null);
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onToggle}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.3)',
            zIndex: 40,
            display: 'none',
          }}
          className="mobile-overlay"
        />
      )}

      {/* Sidebar */}
      <div
        style={{
          width: '260px',
          background: 'var(--gray-900)',
          borderRight: '1px solid var(--gray-800)',
          display: 'flex',
          flexDirection: 'column',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 50,
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease',
        }}
        className="history-sidebar"
      >
        {/* Header */}
        <div style={{ padding: '16px', borderBottom: '1px solid var(--gray-800)' }}>
          <button
            onClick={handleNewChat}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 14px',
              background: 'transparent',
              color: 'var(--white)',
              border: '1px solid var(--gray-700)',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--gray-800)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Plus size={18} />
            Chat Baru
          </button>
        </div>

        {/* History list */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
          {chatSessions.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {chatSessions.map((session) => (
                <div
                  key={session.id}
                  style={{
                    padding: '10px 12px',
                    background: session.id === currentSessionId ? 'var(--gray-800)' : 'transparent',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    position: 'relative',
                    border: session.id === currentSessionId ? '1px solid var(--gray-700)' : '1px solid transparent',
                  }}
                  onMouseEnter={e => {
                    if (session.id !== currentSessionId) {
                      e.currentTarget.style.background = 'var(--gray-800)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (session.id !== currentSessionId) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  <MessageSquare size={16} style={{ color: 'var(--blue-400)', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: '13px',
                      color: 'var(--white)',
                      fontWeight: '500',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}>
                      {session.title}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--gray-400)' }}>
                      {session.messageCount} pesan
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleDeleteSession(session.id, e)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--gray-500)',
                      cursor: 'pointer',
                      padding: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '4px',
                      transition: 'all 0.2s',
                      opacity: 0,
                    }}
                    className="delete-btn"
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'var(--gray-700)';
                      e.currentTarget.style.color = 'var(--red-400)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--gray-500)';
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '32px 16px',
              color: 'var(--gray-500)',
              fontSize: '13px',
            }}>
              Belum ada riwayat chat
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px',
          borderTop: '1px solid var(--gray-800)',
        }}>
          <div style={{
            fontSize: '11px',
            color: 'var(--gray-500)',
            textAlign: 'center',
          }}>
            SyahStudy © 2026
          </div>
        </div>
      </div>

      {/* Modals */}
      <Modal
        isOpen={showNewChatModal}
        onClose={() => setShowNewChatModal(false)}
        onConfirm={confirmNewChat}
        title="Mulai Chat Baru?"
        message="Riwayat chat saat ini akan dihapus. Apakah Anda yakin ingin melanjutkan?"
      />

      <Modal
        isOpen={!!sessionToDelete}
        onClose={() => setSessionToDelete(null)}
        onConfirm={confirmDeleteSession}
        title="Hapus Riwayat Chat?"
        message="Chat ini akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan."
      />

      <style>{`
        .history-sidebar > div:nth-child(2) > div:hover .delete-btn {
          opacity: 1;
        }
      `}</style>
    </>
  );
};
