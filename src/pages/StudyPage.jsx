import { Navbar } from '../components/shared/Navbar';
import { SubjectSelector } from '../components/study/SubjectSelector';
import { ModeSelector } from '../components/study/ModeSelector';
import { ChatInterface } from '../components/study/ChatInterface';

export const StudyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <SubjectSelector />
      <ModeSelector />
      <ChatInterface />
    </div>
  );
};
