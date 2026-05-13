import { useStudy } from '../../context/StudyContext';

export const ModeSelector = () => {
  const { mode, setMode } = useStudy();
  const modes = [
    { id: 'explain', label: 'Explain' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'summary', label: 'Summary' }
  ];

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex gap-1">
          {modes.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`px-6 py-3 font-medium transition-all ${
                mode === m.id
                  ? 'bg-blue-600 text-white rounded-t-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-t-lg'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
