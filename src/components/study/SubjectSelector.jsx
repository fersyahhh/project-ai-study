import { useStudy } from '../../context/StudyContext';
import { Code2, Calculator, Languages, Atom, FlaskConical } from 'lucide-react';

const subjects = [
  { id: 'Pemrograman', icon: Code2 },
  { id: 'Matematika', icon: Calculator },
  { id: 'Bahasa Inggris', icon: Languages },
  { id: 'Fisika', icon: Atom },
  { id: 'Kimia', icon: FlaskConical },
];

export const SubjectSelector = () => {
  const { subject, setSubject } = useStudy();

  return (
    <div style={{
      background: 'var(--white)',
      borderBottom: '1px solid var(--gray-200)',
      padding: '12px 16px',
    }}>
      <div style={{ maxWidth: '100%', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: '600',
            color: 'var(--gray-600)',
            minWidth: 'fit-content',
            display: 'none',
          }}
          className="subject-label">Mata Kuliah:</span>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', flex: 1 }}>
            {subjects.map((subj) => {
              const active = subject === subj.id;
              const Icon = subj.icon;
              return (
                <button
                  key={subj.id}
                  onClick={() => setSubject(subj.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    background: active ? 'var(--blue-600)' : 'var(--white)',
                    color: active ? 'var(--white)' : 'var(--gray-700)',
                    border: `2px solid ${active ? 'var(--blue-600)' : 'var(--gray-200)'}`,
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: active ? '600' : '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    if (!active) {
                      e.currentTarget.style.borderColor = 'var(--blue-300)';
                      e.currentTarget.style.background = 'var(--blue-50)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!active) {
                      e.currentTarget.style.borderColor = 'var(--gray-200)';
                      e.currentTarget.style.background = 'var(--white)';
                    }
                  }}
                >
                  <Icon size={16} />
                  <span className="subject-name">{subj.id}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
