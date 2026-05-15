import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #f0f7ff 0%, #e0f0ff 50%, #ffffff 100%)',
      padding: '80px 24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Gradient Orbs */}
      <div style={{
        position: 'absolute',
        top: '-150px',
        right: '-150px',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(147,197,253,0.08) 40%, transparent 70%)',
        filter: 'blur(40px)',
        pointerEvents: 'none',
        animation: 'float 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-100px',
        left: '-100px',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(96,165,250,0.12) 0%, transparent 70%)',
        filter: 'blur(50px)',
        pointerEvents: 'none',
        animation: 'float 10s ease-in-out infinite reverse',
      }} />
      
      {/* Geometric Pattern */}
      <div style={{
        position: 'absolute',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        backgroundImage: `
          linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
        opacity: '0.5',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="animate-fade-up" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(147,197,253,0.2))',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(59,130,246,0.2)',
          padding: '8px 16px',
          borderRadius: '24px',
          marginBottom: '24px',
          boxShadow: '0 4px 12px rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.5)',
        }}>
          <div style={{ 
            width: '8px', 
            height: '8px', 
            background: 'linear-gradient(135deg, var(--blue-500), var(--blue-600))', 
            borderRadius: '50%',
            boxShadow: '0 0 8px rgba(59,130,246,0.6)',
            animation: 'pulse 2s ease-in-out infinite',
          }} />
          <span style={{
            fontSize: '13px',
            fontWeight: '600',
            background: 'linear-gradient(135deg, var(--blue-700), var(--blue-600))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>AI-Powered Learning</span>
        </div>

        <h1 className="animate-fade-up delay-1" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(40px, 6vw, 72px)',
          fontWeight: '700',
          lineHeight: '1.1',
          color: 'var(--gray-900)',
          maxWidth: '800px',
          marginBottom: '24px',
          textShadow: '0 2px 20px rgba(59,130,246,0.1)',
        }}>
          Belajar Lebih{' '}
          <span style={{
            background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            position: 'relative',
            display: 'inline-block',
          }}>
            Cerdas
            <span style={{
              position: 'absolute',
              bottom: '-8px',
              left: '0',
              right: '0',
              height: '4px',
              background: 'linear-gradient(90deg, transparent, #3b82f6, transparent)',
              borderRadius: '2px',
              opacity: '0.4',
            }} />
          </span>
          <br />
          Bersama Syah Study
        </h1>

        <p className="animate-fade-up delay-2" style={{
          fontSize: '18px',
          color: 'var(--gray-600)',
          maxWidth: '560px',
          lineHeight: '1.7',
          marginBottom: '40px',
          fontWeight: '400',
        }}>
          Asisten belajar personal yang memahami cara Anda berpikir. 
          Jelaskan konsep, latihan soal, atau rangkum materi — kapan saja.
        </p>

        <div className="animate-fade-up delay-3" style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <Link to="/study" style={{ 
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '14px 32px',
            background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
            color: 'white',
            borderRadius: '12px',
            fontWeight: '600',
            fontSize: '16px',
            boxShadow: '0 4px 16px rgba(37,99,235,0.3), 0 8px 32px rgba(37,99,235,0.15)',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,99,235,0.4), 0 12px 40px rgba(37,99,235,0.2)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 16px rgba(37,99,235,0.3), 0 8px 32px rgba(37,99,235,0.15)';
          }}>
            <span style={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
              transition: 'left 0.5s',
            }} className="btn-shine" />
            Mulai Sekarang
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <span style={{ 
            color: 'var(--gray-600)', 
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z" fill="currentColor" opacity="0.3"/>
            </svg>
            Gratis · Tanpa daftar
          </span>
        </div>

        <div className="animate-fade-up delay-4" style={{
          display: 'flex',
          gap: '24px',
          marginTop: '64px',
          flexWrap: 'wrap',
        }}>
          {[
            { num: '5', label: 'Mata Kuliah', color: '#3b82f6' },
            { num: '3', label: 'Mode Belajar', color: '#2563eb' },
            { num: 'AI', label: 'Powered', color: '#1d4ed8' },
          ].map(({ num, label, color }) => (
            <div key={label} style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7))',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(59,130,246,0.15)',
              borderRadius: '16px',
              padding: '24px 32px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.04), 0 8px 32px rgba(59,130,246,0.08)',
              transition: 'all 0.3s ease',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.06), 0 12px 40px rgba(59,130,246,0.12)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.04), 0 8px 32px rgba(59,130,246,0.08)';
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '48px',
                fontWeight: '700',
                background: `linear-gradient(135deg, ${color}, #60a5fa)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: '1',
                marginBottom: '8px',
                textShadow: '0 4px 12px rgba(59,130,246,0.2)',
              }}>{num}</div>
              <div style={{ 
                fontSize: '14px', 
                color: 'var(--gray-600)', 
                fontWeight: '600',
                letterSpacing: '0.5px',
              }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
