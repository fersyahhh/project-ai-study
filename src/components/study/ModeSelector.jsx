import { useStudy } from '../../context/StudyContext';

const modes = [
  {
    id: 'explain',
    label: 'Explain',
    desc: 'Pahami konsep',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'quiz',
    label: 'Quiz',
    desc: 'Latihan soal',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2 5h12M2 8h9M2 11h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="13" cy="11" r="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    id: 'summary',
    label: 'Summary',
    desc: 'Rangkum materi',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M5 6h6M5 8.5h4M5 11h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export const ModeSelector = () => {
  const { mode, setMode } = useStudy();

  return (
    <div style={{
      background: 'var(--white)',
      borderBottom: '1px solid var(--gray-200)',
      padding: '0 24px',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', gap: '4px' }}>
        {modes.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 20px',
                background: active ? 'var(--blue-50)' : 'transparent',
                color: active ? 'var(--blue-700)' : 'var(--gray-600)',
                border: 'none',
                borderBottom: `3px solid ${active ? 'var(--blue-600)' : 'transparent'}`,
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontSize: '14px',
                fontWeight: active ? '600' : '500',
              }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.color = 'var(--gray-900)';
                  e.currentTarget.style.background = 'var(--gray-50)';
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.color = 'var(--gray-600)';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {m.icon}
              <span>{m.label}</span>
              {active && (
                <span style={{
                  fontSize: '12px',
                  color: 'var(--blue-600)',
                  opacity: 0.8,
                }}>· {m.desc}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
