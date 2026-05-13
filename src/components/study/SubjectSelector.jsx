import { useStudy } from '../../context/StudyContext';

export const SubjectSelector = () => {
  const { subject, setSubject } = useStudy();
  const subjects = ['Pemrograman', 'Matematika', 'Bahasa Inggris', 'Fisika', 'Kimia'];

  return (
    <div className="border-b border-gray-200 bg-white px-4 py-4">
      <div className="max-w-5xl mx-auto">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Pilih Mata Kuliah
        </label>
        <div className="flex flex-wrap gap-2">
          {subjects.map((subj) => (
            <button
              key={subj}
              onClick={() => setSubject(subj)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                subject === subj
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
