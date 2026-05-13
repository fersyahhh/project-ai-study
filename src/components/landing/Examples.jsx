export const Examples = () => {
  const examples = [
    {
      mode: 'Explain Mode',
      user: 'Jelaskan apa itu recursion dalam pemrograman',
      ai: 'Recursion adalah teknik pemrograman di mana sebuah fungsi memanggil dirinya sendiri. Bayangkan seperti cermin yang berhadapan - pantulan akan terus berulang. Contoh sederhana: menghitung faktorial...'
    },
    {
      mode: 'Quiz Mode',
      user: 'Buatkan soal tentang integral',
      ai: 'Baik! Ini soal untuk kamu:\n\nHitunglah ∫(2x + 3)dx\n\nA. x² + 3x + C\nB. 2x² + 3x + C\nC. x² + 3 + C\nD. 2x + 3x + C\n\nSilakan pilih jawaban yang benar!'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Contoh Penggunaan
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {examples.map((example, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="text-sm font-semibold text-blue-600 mb-4">{example.mode}</div>
              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white rounded-lg px-4 py-2 max-w-xs">
                    {example.user}
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-900 rounded-lg px-4 py-2 max-w-md">
                    {example.ai}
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
