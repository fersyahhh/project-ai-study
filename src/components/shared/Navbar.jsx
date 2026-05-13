import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl">
            <BookOpen size={28} />
            <span>SyahStudy</span>
          </Link>
          <div className="flex gap-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link to="/study" className="text-gray-600 hover:text-blue-600 transition-colors">
              Mulai Belajar
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
