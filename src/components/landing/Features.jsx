export const Features = () => {
  const features = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2"/>
          <path d="M14 9v7M14 20v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Explain Mode',
      description: 'Tanyakan konsep apapun dan dapatkan penjelasan mendalam dengan contoh konkret dan analogi yang mudah dipahami.',
      gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)',
      bgGradient: 'linear-gradient(135deg, rgba(59,130,246,0.05), rgba(37,99,235,0.08))',
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M5 8h18M5 14h14M5 20h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="22" cy="20" r="4" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Quiz Mode',
      description: 'Latihan soal adaptif dengan berbagai tingkat kesulitan. AI memberikan pembahasan detail setelah setiap jawaban.',
      gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
      bgGradient: 'linear-gradient(135deg, rgba(37,99,235,0.05), rgba(29,78,216,0.08))',
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="4" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M9 10h10M9 15h7M9 20h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Summary Mode',
      description: 'Rangkuman materi yang padat dan terstruktur, fokus pada poin-poin kunci yang perlu dikuasai.',
      gradient: 'linear-gradient(135deg, #1d4ed8, #1e40af)',
      bgGradient: 'linear-gradient(135deg, rgba(29,78,216,0.05), rgba(30,64,175,0.08))',
    },
  ];

  return (
    <section style={{
      background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
      padding: '80px 24px',
      position: 'relative',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: '700',
            color: 'var(--gray-900)',
            marginBottom: '16px',
            background: 'linear-gradient(135deg, var(--gray-900), var(--gray-700))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Fitur Unggulan
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--gray-600)', maxWidth: '600px', margin: '0 auto' }}>
            Tiga cara belajar yang disesuaikan dengan kebutuhan Anda
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.85))',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(59,130,246,0.1)',
                borderRadius: '20px',
                padding: '32px',
                cursor: 'default',
                boxShadow: '0 4px 20px rgba(0,0,0,0.04), 0 8px 40px rgba(59,130,246,0.06)',
                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.08), 0 16px 56px rgba(59,130,246,0.12)';
                e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.04), 0 8px 40px rgba(59,130,246,0.06)';
                e.currentTarget.style.borderColor = 'rgba(59,130,246,0.1)';
              }}
            >
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '200px',
                height: '200px',
                background: feature.bgGradient,
                borderRadius: '50%',
                filter: 'blur(60px)',
                opacity: '0.5',
                pointerEvents: 'none',
              }} />
              <div style={{
                width: '64px', height: '64px',
                background: feature.gradient,
                borderRadius: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white',
                marginBottom: '20px',
                boxShadow: '0 8px 24px rgba(59,130,246,0.25)',
                position: 'relative',
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '22px',
                fontWeight: '600',
                color: 'var(--gray-900)',
                marginBottom: '12px',
              }}>{feature.title}</h3>
              <p style={{
                fontSize: '15px',
                color: 'var(--gray-600)',
                lineHeight: '1.7',
              }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
