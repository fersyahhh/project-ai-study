import { MessageCircle, Brain, FileText } from 'lucide-react';

export const Features = () => {
  const features = [
    {
      icon: <MessageCircle size={40} />,
      title: 'Explain Mode',
      description: 'Tanyakan konsep apapun dan dapatkan penjelasan yang mudah dipahami dengan contoh konkret dan analogi yang relatable.'
    },
    {
      icon: <Brain size={40} />,
      title: 'Quiz Mode',
      description: 'Latihan soal dengan berbagai tingkat kesulitan. AI akan memberikan pembahasan detail setelah Anda menjawab.'
    },
    {
      icon: <FileText size={40} />,
      title: 'Summary Mode',
      description: 'Dapatkan rangkuman materi yang padat dan terstruktur dengan fokus pada poin-poin penting.'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Fitur Unggulan
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-blue-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
