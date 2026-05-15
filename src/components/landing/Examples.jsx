import { useState, useEffect } from 'react';
import { Lightbulb, FileQuestion, FileText } from 'lucide-react';

export const Examples = () => {
  const examples = [
    {
      mode: 'Explain',
      subject: 'Pemrograman',
      icon: Lightbulb,
      user: 'Jelaskan apa itu recursion dalam pemrograman',
      ai: 'Recursion adalah teknik di mana fungsi memanggil dirinya sendiri. Bayangkan seperti cermin berhadapan — pantulan terus berulang hingga kondisi berhenti terpenuhi.\n\nContoh: faktorial(5) = 5 × faktorial(4) = 5 × 4 × 3 × 2 × 1',
      gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)',
      type: 'chat',
    },
    {
      mode: 'Quiz',
      subject: 'Matematika',
      icon: FileQuestion,
      question: 'Berapa hasil dari 7² - 3²?',
      options: ['40', '16', '58', '32'],
      correct: 0,
      gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
      type: 'quiz',
    },
    {
      mode: 'Summary',
      subject: 'Fisika',
      icon: FileText,
      user: 'Rangkum hukum Newton',
      ai: 'Hukum Newton (3 Hukum Gerak):\n\n1. Hukum I: Benda diam/bergerak tetap jika tidak ada gaya\n2. Hukum II: F = ma (gaya = massa × percepatan)\n3. Hukum III: Aksi = Reaksi (gaya berlawanan arah)',
      gradient: 'linear-gradient(135deg, #1d4ed8, #1e40af)',
      type: 'chat',
    },
  ];

  const [activeMode, setActiveMode] = useState(0);
  const [displayedUser, setDisplayedUser] = useState('');
  const [displayedAi, setDisplayedAi] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  useEffect(() => {
    const example = examples[activeMode];
    
    if (example.type === 'quiz') {
      setShowQuiz(true);
      setSelectedAnswer(null);
      setDisplayedUser('');
      setDisplayedAi('');
      setIsTyping(false);
      return;
    }

    // Reset state immediately to prevent flicker
    setShowQuiz(false);
    setDisplayedUser('');
    setDisplayedAi('');
    setIsTyping(true);

    const userText = example.user;
    const aiText = example.ai;
    let userIndex = 0;
    let aiIndex = 0;
    let userInterval;
    let aiInterval;

    // Start user typing animation
    userInterval = setInterval(() => {
      if (userIndex < userText.length) {
        setDisplayedUser(userText.slice(0, userIndex + 1));
        userIndex++;
      } else {
        clearInterval(userInterval);
        // Start AI typing after user finishes
        setTimeout(() => {
          aiInterval = setInterval(() => {
            if (aiIndex < aiText.length) {
              setDisplayedAi(aiText.slice(0, aiIndex + 1));
              aiIndex++;
            } else {
              clearInterval(aiInterval);
              setIsTyping(false);
            }
          }, 20);
        }, 500);
      }
    }, 30);

    // Cleanup function to stop animations when switching modes
    return () => {
      if (userInterval) clearInterval(userInterval);
      if (aiInterval) clearInterval(aiInterval);
    };
  }, [activeMode]);

  const currentExample = examples[activeMode];

  return (
    <section style={{
      background: 'linear-gradient(180deg, #ffffff 0%, #f0f7ff 100%)',
      padding: 'clamp(48px, 10vw, 80px) clamp(16px, 5vw, 24px)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(32px, 8vw, 56px)' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 6vw, 48px)',
            fontWeight: '700',
            background: 'linear-gradient(135deg, var(--gray-900), var(--gray-700))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '12px',
          }}>
            Lihat Live Preview
          </h2>
          <p style={{ 
            fontSize: 'clamp(15px, 3vw, 18px)', 
            color: 'var(--gray-600)', 
            marginBottom: 'clamp(24px, 5vw, 32px)',
            padding: '0 16px',
          }}>
            Pilih mode dan lihat bagaimana AI membantu proses belajar Anda
          </p>

          <div style={{
            display: 'inline-flex',
            gap: 'clamp(8px, 2vw, 12px)',
            background: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(10px)',
            padding: 'clamp(6px, 1.5vw, 8px)',
            borderRadius: '16px',
            border: '1px solid rgba(59,130,246,0.15)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            flexWrap: 'wrap',
            justifyContent: 'center',
            maxWidth: '100%',
          }}>
            {examples.map((ex, i) => {
              const IconComponent = ex.icon;
              return (
                <button
                  key={i}
                  onClick={() => setActiveMode(i)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'clamp(6px, 1.5vw, 8px)',
                    padding: 'clamp(8px, 2vw, 10px) clamp(12px, 3vw, 20px)',
                    background: activeMode === i ? ex.gradient : 'transparent',
                    color: activeMode === i ? 'white' : 'var(--gray-700)',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: 'clamp(13px, 2.5vw, 14px)',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: activeMode === i ? '0 4px 12px rgba(59,130,246,0.3)' : 'none',
                  }}
                  onMouseEnter={e => {
                    if (activeMode !== i) {
                      e.currentTarget.style.background = 'rgba(59,130,246,0.05)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (activeMode !== i) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  <IconComponent size={16} />
                  {ex.mode}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.85))',
          backdropFilter: 'blur(20px)',
          borderRadius: 'clamp(16px, 4vw, 24px)',
          border: '1px solid rgba(59,130,246,0.2)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.08), 0 8px 24px rgba(59,130,246,0.12)',
          overflow: 'hidden',
        }}>
          <div style={{
            padding: 'clamp(12px, 3vw, 16px) clamp(16px, 4vw, 24px)',
            background: currentExample.gradient,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div style={{ display: 'flex', gap: 'clamp(6px, 1.5vw, 8px)' }}>
              <div style={{ width: 'clamp(10px, 2vw, 12px)', height: 'clamp(10px, 2vw, 12px)', borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }} />
              <div style={{ width: 'clamp(10px, 2vw, 12px)', height: 'clamp(10px, 2vw, 12px)', borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }} />
              <div style={{ width: 'clamp(10px, 2vw, 12px)', height: 'clamp(10px, 2vw, 12px)', borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }} />
            </div>
            <div style={{
              fontSize: 'clamp(11px, 2.5vw, 13px)',
              fontWeight: '600',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(6px, 1.5vw, 8px)',
            }}>
              {(() => {
                const IconComponent = currentExample.icon;
                return <IconComponent size={14} />;
              })()}
              <span style={{ display: window.innerWidth < 480 ? 'none' : 'inline' }}>
                {currentExample.mode} Mode · {currentExample.subject}
              </span>
              <span style={{ display: window.innerWidth >= 480 ? 'none' : 'inline' }}>
                {currentExample.mode}
              </span>
            </div>
            <div style={{ width: 'clamp(24px, 6vw, 36px)' }} />
          </div>

          <div style={{
            padding: 'clamp(20px, 5vw, 32px) clamp(16px, 4vw, 24px)',
            minHeight: 'clamp(240px, 50vw, 320px)',
            background: 'linear-gradient(180deg, rgba(248,250,252,0.5) 0%, rgba(255,255,255,0.5) 100%)',
          }}>
            {currentExample.type === 'quiz' && showQuiz ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(12px, 3vw, 16px)' }}>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(16px, 3.5vw, 18px)',
                  fontWeight: '600',
                  color: 'var(--gray-900)',
                  marginBottom: 'clamp(4px, 1vw, 8px)',
                  lineHeight: '1.4',
                }}>
                  {currentExample.question}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(8px, 2vw, 10px)' }}>
                  {currentExample.options.map((opt, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'clamp(10px, 2.5vw, 12px)',
                        padding: 'clamp(10px, 2.5vw, 12px) clamp(12px, 3vw, 16px)',
                        background: i === currentExample.correct ? '#f0fdf4' : 'white',
                        border: `2px solid ${i === currentExample.correct ? '#22c55e' : 'var(--gray-200)'}`,
                        borderRadius: '8px',
                        fontSize: 'clamp(13px, 2.8vw, 14px)',
                        fontWeight: '500',
                        color: 'var(--gray-900)',
                        transition: 'all 0.2s ease',
                        pointerEvents: 'none',
                      }}
                    >
                      <span style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 'clamp(24px, 5vw, 28px)',
                        height: 'clamp(24px, 5vw, 28px)',
                        background: i === currentExample.correct ? '#22c55e' : 'var(--blue-600)',
                        borderRadius: '6px',
                        color: 'white',
                        fontSize: 'clamp(12px, 2.5vw, 13px)',
                        fontWeight: '600',
                        flexShrink: 0,
                      }}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(12px, 3vw, 16px)' }}>
                {displayedUser && (
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{
                      background: currentExample.gradient,
                      color: 'white',
                      padding: 'clamp(10px, 2.5vw, 12px) clamp(14px, 3.5vw, 18px)',
                      borderRadius: '16px 16px 4px 16px',
                      fontSize: 'clamp(13px, 2.8vw, 15px)',
                      maxWidth: '85%',
                      lineHeight: '1.5',
                      boxShadow: '0 4px 12px rgba(59,130,246,0.2)',
                    }}>
                      {displayedUser}
                    </div>
                  </div>
                )}

                {displayedAi && (
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <div style={{
                      background: 'white',
                      color: 'var(--gray-800)',
                      padding: 'clamp(10px, 2.5vw, 12px) clamp(14px, 3.5vw, 18px)',
                      borderRadius: '16px 16px 16px 4px',
                      fontSize: 'clamp(13px, 2.8vw, 15px)',
                      maxWidth: '90%',
                      lineHeight: '1.6',
                      whiteSpace: 'pre-line',
                      border: '1px solid rgba(59,130,246,0.1)',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                    }}>
                      {displayedAi}
                      {isTyping && (
                        <span style={{
                          display: 'inline-block',
                          width: '3px',
                          height: 'clamp(14px, 3vw, 16px)',
                          background: 'var(--blue-600)',
                          marginLeft: '2px',
                          animation: 'blink 1s infinite',
                        }} />
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <p style={{
          textAlign: 'center',
          marginTop: 'clamp(16px, 4vw, 24px)',
          fontSize: 'clamp(12px, 2.5vw, 14px)',
          color: 'var(--gray-500)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(6px, 1.5vw, 8px)',
          padding: '0 16px',
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Klik mode di atas untuk melihat contoh berbeda
        </p>
      </div>
    </section>
  );
};
