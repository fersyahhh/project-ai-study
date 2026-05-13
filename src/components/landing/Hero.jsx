import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <section style={{
      background: 'linear-gradient(180deg, var(--blue-50) 0%, var(--white) 100%)',
      padding: '80px 24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        top: '-100px',
        right: '-100px',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
        <div className="animate-fade-up" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'var(--blue-100)',
          padding: '6px 14px',
          borderRadius: '20px',
          marginBottom: '24px',
        }}>
          <div style={{ width: '6px', height: '6px', background: 'var(--blue-600)', borderRadius: '50%' }} />
          <span style={{
            fontSize: '13px',
            fontWeight: '500',
            color: 'var(--blue-700)',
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
        }}>
          Belajar Lebih{' '}
          <span style={{
            background: 'linear-gradient(135deg, var(--blue-600), var(--blue-700))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Cerdas</span>
          <br />
          Bersama AI Tutor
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
          <Link to="/study" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            Mulai Sekarang
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <span style={{ color: 'var(--gray-500)', fontSize: '14px' }}>
            Gratis · Tanpa daftar
          </span>
        </div>

        <div className="animate-fade-up delay-4" style={{
          display: 'flex',
          gap: '48px',
          marginTop: '64px',
          paddingTop: '32px',
          borderTop: '1px solid var(--gray-200)',
          flexWrap: 'wrap',
        }}>
          {[
            { num: '5', label: 'Mata Kuliah' },
            { num: '3', label: 'Mode Belajar' },
            { num: '∞', label: 'Pertanyaan' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '40px',
                fontWeight: '700',
                background: 'linear-gradient(135deg, var(--blue-600), var(--blue-700))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: '1',
                marginBottom: '8px',
              }}>{num}</div>
              <div style={{ fontSize: '14px', color: 'var(--gray-600)', fontWeight: '500' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
