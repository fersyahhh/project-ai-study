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

  useEffect(() => {
    const history = loadHistory();
    if (history) {
      setSubject(history.subject || 'Pemrograman');
      setMode(history.mode || 'explain');
      setMessages(history.messages || []);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      saveHistory({ subject, mode, messages });
    }
  }, [messages, subject, mode]);

  const sendUserMessage = async (content) => {
    const userMessage = { role: 'user', content };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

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
    clearStoredHistory();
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
      clearHistory
    }}>
      {children}
    </StudyContext.Provider>
  );
};
