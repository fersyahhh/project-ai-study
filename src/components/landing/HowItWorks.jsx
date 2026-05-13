import { BookOpen, Settings, MessageSquare } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      icon: <BookOpen size={32} />,
      title: 'Pilih Mata Kuliah',
      description: 'Pilih dari 5 mata kuliah: Pemrograman, Matematika, Bahasa Inggris, Fisika, atau Kimia'
    },
    {
      icon: <Settings size={32} />,
      title: 'Pilih Mode Belajar',
      description: 'Tentukan mode yang sesuai: Explain, Quiz, atau Summary'
    },
    {
      icon: <MessageSquare size={32} />,
      title: 'Mulai Belajar',
      description: 'Chat dengan AI tutor dan dapatkan bantuan belajar yang Anda butuhkan'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Cara Menggunakan
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                {step.icon}
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2">{index + 1}</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
