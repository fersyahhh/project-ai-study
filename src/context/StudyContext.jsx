import { createContext, useContext, useState, useEffect } from 'react';
import { saveHistory, loadHistory, clearHistory as clearStoredHistory } from '../utils/localStorage';
import { sendMessage } from '../services/geminiService';

const StudyContext = createContext();

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (!context) throw new Error('useStudy must be used within StudyProvider');
  return context;
};

export const StudyProvider = ({ children }) => {
  const [subject, setSubject] = useState('Pemrograman');
  const [mode, setMode] = useState('explain');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatSessions, setChatSessions] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);

  useEffect(() => {
    const history = loadHistory();
    if (history) {
      setSubject(history.subject || 'Pemrograman');
      setMode(history.mode || 'explain');
      setMessages(history.messages || []);
      setChatSessions(history.chatSessions || []);
      setCurrentSessionId(history.currentSessionId || null);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0 || chatSessions.length > 0) {
      saveHistory({ subject, mode, messages, chatSessions, currentSessionId });
    }
  }, [messages, subject, mode, chatSessions, currentSessionId]);

  const sendUserMessage = async (content) => {
    const userMessage = { role: 'user', content };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    // Create or update session
    if (messages.length === 0) {
      const sessionId = Date.now().toString();
      const newSession = {
        id: sessionId,
        title: content.slice(0, 50),
        timestamp: new Date().toISOString(),
        messageCount: 1,
      };
      setChatSessions([newSession, ...chatSessions]);
      setCurrentSessionId(sessionId);
    } else if (currentSessionId) {
      setChatSessions(prev => 
        prev.map(s => s.id === currentSessionId 
          ? { ...s, messageCount: newMessages.length }
          : s
        )
      );
    }

    try {
      const assistantMessage = { role: 'assistant', content: '' };
      setMessages([...newMessages, assistantMessage]);

      await sendMessage(subject, mode, [...newMessages, { role: 'user', content }], (text) => {
        setMessages([...newMessages, { role: 'assistant', content: text }]);
      });
    } catch (error) {
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: 'Maaf, terjadi kesalahan. Silakan coba lagi.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => {
    setMessages([]);
    setCurrentSessionId(null);
    clearStoredHistory();
  };

  const deleteSession = (sessionId) => {
    setChatSessions(prev => prev.filter(s => s.id !== sessionId));
    if (currentSessionId === sessionId) {
      setMessages([]);
      setCurrentSessionId(null);
    }
  };

  return (
    <StudyContext.Provider value={{
      subject,
      setSubject,
      mode,
      setMode,
      messages,
      isLoading,
      sendUserMessage,
      clearHistory,
      chatSessions,
      currentSessionId,
      deleteSession,
    }}>
      {children}
    </StudyContext.Provider>
  );
};
