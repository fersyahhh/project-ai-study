import { Link } from 'react-router-dom';
import { Button } from '../shared/Button';

export const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl font-bold mb-6">
          SyahStudy - Asisten Belajar AI Anda
        </h1>
        <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
          Belajar lebih efektif dengan AI tutor personal yang siap membantu Anda memahami materi, 
          membuat soal latihan, dan merangkum pelajaran
        </p>
        <Link to="/study">
          <Button variant="secondary" className="text-lg">
            Mulai Belajar Sekarang
          </Button>
        </Link>
      </div>
    </section>
  );
};
