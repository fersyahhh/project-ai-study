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
    },
  ];

  return (
    <section style={{
      background: 'var(--white)',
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
              className="card card-hover"
              style={{
                padding: '32px',
                cursor: 'default',
              }}
            >
              <div style={{
                width: '56px', height: '56px',
                background: 'var(--blue-50)',
                borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--blue-600)',
                marginBottom: '20px',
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
