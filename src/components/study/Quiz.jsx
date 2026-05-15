import { useState, useEffect } from 'react';
import { useStudy } from '../../context/StudyContext';
import { generateQuizQuestions } from '../../services/geminiService';

export default function Quiz() {
  const { subject } = useStudy();
  const [level, setLevel] = useState('easy');
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadQuestions = async () => {
      setLoading(true);
      setError(null);
      try {
        const qs = await generateQuizQuestions(subject, level);
        setQuestions(qs);
        setCurrentQ(0);
        setSelected(null);
        setScore(0);
        setShowResult(false);
        setAnswered(false);
      } catch (err) {
        setError('Gagal memuat soal. Silakan coba lagi.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadQuestions();
  }, [subject, level]);

  const q = questions[currentQ];

  const handleAnswer = (opt) => {
    if (answered) return;
    setSelected(opt);
    setAnswered(true);
    if (opt === q.a) setScore(score + 1);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80 && level === 'easy') {
      setLevel('medium');
    } else if (percentage >= 80 && level === 'medium') {
      setLevel('hard');
    } else {
      setLevel(level);
    }
  };

  if (loading) {
    return (
      <div className="quiz-container">
        <div className="quiz-loading">
          <div className="loading-spinner"></div>
          <p>Memuat soal quiz...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="quiz-container">
        <div className="quiz-error">
          <p>{error}</p>
          <button onClick={() => setLevel(level)} className="quiz-btn">Coba Lagi</button>
        </div>
      </div>
    );
  }

  if (!q) return null;

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    const canLevelUp = percentage >= 80 && level !== 'hard';
    const levelNames = { easy: 'Mudah', medium: 'Sedang', hard: 'Sulit' };
    
    return (
      <div className="quiz-container">
        <div className="quiz-result">
          <div className="result-circle">
            <svg className="result-svg" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" className="result-bg" />
              <circle cx="60" cy="60" r="54" className="result-progress" 
                style={{ strokeDashoffset: 339.3 - (339.3 * percentage) / 100 }} />
            </svg>
            <div className="result-percentage">{Math.round(percentage)}%</div>
          </div>
          <div className="result-level">Level: {levelNames[level]}</div>
          <h2 className="result-title">Quiz Selesai</h2>
          <div className="result-score">{score} dari {questions.length} benar</div>
          <p className="result-text">
            {canLevelUp ? `Sempurna! Kamu naik ke level ${level === 'easy' ? 'Sedang' : 'Sulit'}!` :
             percentage >= 80 ? 'Luar biasa! Kamu menguasai materi ini!' : 
             percentage >= 60 ? 'Bagus! Terus tingkatkan pemahamanmu!' : 
             'Jangan menyerah! Coba lagi untuk hasil lebih baik!'}
          </p>
          <button onClick={handleRestart} className="quiz-btn">
            {canLevelUp ? 'Lanjut ke Level Berikutnya' : 'Coba Lagi'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="quiz-progress">
          <div className="progress-bar" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
        </div>
        <div className="quiz-counter">{currentQ + 1}/{questions.length}</div>
      </div>

      <div className="quiz-card">
        <h3 className="quiz-question">{q.q}</h3>
        <div className="quiz-options">
          {q.opts.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              disabled={answered}
              className={`quiz-option ${selected === opt ? (opt === q.a ? 'correct' : 'wrong') : ''} ${answered && opt === q.a ? 'correct' : ''}`}
            >
              <span className="option-label">{String.fromCharCode(65 + i)}</span>
              <span className="option-text">{opt}</span>
            </button>
          ))}
        </div>
      </div>

      {answered && (
        <button onClick={handleNext} className="quiz-btn">
          {currentQ < questions.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil'}
        </button>
      )}
    </div>
  );
}