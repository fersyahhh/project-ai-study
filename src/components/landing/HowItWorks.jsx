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
    },
  ];

  return (
    <section style={{
      background: 'var(--gray-50)',
      padding: '80px 24px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: '700',
            color: 'var(--gray-900)',
            marginBottom: '16px',
          }}>
            Cara Menggunakan
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--gray-600)' }}>
            Tiga langkah sederhana untuk memulai
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          {steps.map((step) => (
            <div key={step.step} style={{ textAlign: 'center' }}>
              <div style={{
                width: '72px', height: '72px',
                background: 'linear-gradient(135deg, var(--blue-600), var(--blue-700))',
                borderRadius: '16px',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--white)',
                marginBottom: '20px',
              }}>
                {step.icon}
              </div>
              <div style={{
                fontSize: '14px',
                fontWeight: '600',
                color: 'var(--blue-600)',
                marginBottom: '12px',
              }}>LANGKAH {step.step}</div>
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
              }}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
