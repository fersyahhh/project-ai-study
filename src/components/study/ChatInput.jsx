import { useState } from 'react';
import { Send, Trash2 } from 'lucide-react';
import { useStudy } from '../../context/StudyContext';

export const ChatInput = () => {
  const { sendUserMessage, isLoading, clearHistory, messages } = useStudy();
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendUserMessage(input.trim());
      setInput('');
    }
  };

  const handleClear = () => {
    if (messages.length > 0 && confirm('Hapus semua riwayat chat?')) {
      clearHistory();
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4">
      <div className="max-w-5xl mx-auto">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Ketik pesan Anda..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
            rows="2"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send size={20} />
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
          >
            <Trash2 size={20} />
          </button>
        </form>
        {isLoading && (
          <p className="text-sm text-gray-500 mt-2">AI sedang mengetik...</p>
        )}
      </div>
    </div>
  );
};
