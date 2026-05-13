export const Examples = () => {
  const examples = [
    {
      mode: 'Explain Mode',
      subject: 'Pemrograman',
      user: 'Jelaskan apa itu recursion dalam pemrograman',
      ai: 'Recursion adalah teknik di mana fungsi memanggil dirinya sendiri. Bayangkan seperti cermin berhadapan — pantulan terus berulang hingga kondisi berhenti terpenuhi.\n\nContoh: faktorial(5) = 5 × faktorial(4) = 5 × 4 × 3 × 2 × 1',
    },
    {
      mode: 'Quiz Mode',
      subject: 'Matematika',
      user: 'Buatkan soal tentang integral',
      ai: 'Soal untuk kamu:\n\nHitunglah ∫(2x + 3)dx\n\nA. x² + 3x + C\nB. 2x² + 3x + C\nC. x² + 3 + C\nD. 2x + 3x + C\n\nPilih jawaban yang benar!',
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
            Contoh Penggunaan
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--gray-600)' }}>
            Lihat bagaimana AI membantu proses belajar Anda
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
          {examples.map((ex, i) => (
            <div key={i} className="card" style={{ overflow: 'hidden' }}>
              <div style={{
                padding: '16px 20px',
                background: 'var(--gray-50)',
                borderBottom: '1px solid var(--gray-200)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--blue-100)',
                  padding: '4px 10px',
                  borderRadius: '12px',
                }}>
                  <div style={{ width: '6px', height: '6px', background: 'var(--blue-600)', borderRadius: '50%' }} />
                  <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--blue-700)' }}>{ex.mode}</span>
                </div>
                <span style={{ fontSize: '12px', color: 'var(--gray-500)' }}>{ex.subject}</span>
              </div>

              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div style={{
                    background: 'var(--blue-600)',
                    color: 'var(--white)',
                    padding: '10px 14px',
                    borderRadius: '12px 12px 4px 12px',
                    fontSize: '14px',
                    maxWidth: '85%',
                    lineHeight: '1.5',
                  }}>
                    {ex.user}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{
                    background: 'var(--gray-100)',
                    color: 'var(--gray-800)',
                    padding: '10px 14px',
                    borderRadius: '12px 12px 12px 4px',
                    fontSize: '14px',
                    maxWidth: '90%',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-line',
                  }}>
                    {ex.ai}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
