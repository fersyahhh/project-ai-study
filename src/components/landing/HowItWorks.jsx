export const HowItWorks = () => {
  const steps = [
    {
      step: '01',
      title: 'Pilih Mata Kuliah',
      description: 'Pilih dari 5 mata kuliah: Pemrograman, Matematika, Bahasa Inggris, Fisika, atau Kimia.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)',
    },
    {
      step: '02',
      title: 'Pilih Mode Belajar',
      description: 'Tentukan mode yang sesuai kebutuhan: Explain untuk pemahaman, Quiz untuk latihan, Summary untuk rangkuman.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
    },
    {
      step: '03',
      title: 'Mulai Belajar',
      description: 'Chat langsung dengan AI tutor. Tanya apa saja, kapan saja — AI siap membantu 24/7.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      gradient: 'linear-gradient(135deg, #1d4ed8, #1e40af)',
    },
  ];

  return (
    <section style={{
      background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
      padding: '80px 24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative gradient orb */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
      }} />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: '700',
            background: 'linear-gradient(135deg, var(--gray-900), var(--gray-700))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '16px',
          }}>
            Cara Menggunakan
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--gray-600)' }}>
            Tiga langkah sederhana untuk memulai
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '32px',
          position: 'relative',
        }}>
          {/* Connection line */}
          <div style={{
            position: 'absolute',
            top: '36px',
            left: '15%',
            right: '15%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent)',
            zIndex: 0,
            display: window.innerWidth > 768 ? 'block' : 'none',
          }} />
          
          {steps.map((step, index) => (
            <div key={step.step} style={{ 
              textAlign: 'center',
              position: 'relative',
              zIndex: 1,
            }}>
              <div style={{
                width: '80px', 
                height: '80px',
                background: step.gradient,
                borderRadius: '20px',
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                marginBottom: '20px',
                boxShadow: '0 8px 24px rgba(59,130,246,0.25), 0 16px 48px rgba(59,130,246,0.15)',
                position: 'relative',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(59,130,246,0.35), 0 20px 56px rgba(59,130,246,0.2)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(59,130,246,0.25), 0 16px 48px rgba(59,130,246,0.15)';
              }}>
                {step.icon}
                <div style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  width: '32px',
                  height: '32px',
                  background: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: 'var(--blue-600)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}>
                  {step.step}
                </div>
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '22px',
                fontWeight: '600',
                color: 'var(--gray-900)',
                marginBottom: '12px',
              }}>{step.title}</h3>
              <p style={{
                fontSize: '15px',
                color: 'var(--gray-600)',
                lineHeight: '1.7',
                maxWidth: '320px',
                margin: '0 auto',
              }}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
