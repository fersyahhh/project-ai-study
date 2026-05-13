import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { LandingPage } from './pages/LandingPage';
import { StudyPage } from './pages/StudyPage';

function App() {
  return (
    <StudyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/study" element={<StudyPage />} />
        </Routes>
      </BrowserRouter>
    </StudyProvider>
  );
}

export default App;
