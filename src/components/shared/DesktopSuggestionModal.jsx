import { useEffect, useState } from 'react';
import { Monitor, X, Sparkles } from 'lucide-react';

export const DesktopSuggestionModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenSuggestion = localStorage.getItem('hasSeenDesktopSuggestion');
    const isMobile = window.innerWidth < 768;
    
    if (!hasSeenSuggestion && isMobile) {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('hasSeenDesktopSuggestion', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="desktop-suggestion-modal" onClick={e => e.stopPropagation()}>
        <button onClick={handleClose} className="modal-close-btn">
          <X size={20} />
        </button>
        
        <div className="modal-header-section">
          <div className="modal-icon-wrapper">
            <div className="modal-icon-bg"></div>
            <Monitor size={28} strokeWidth={2} />
          </div>
          <div className="modal-badge">
            <Sparkles size={12} />
            <span>Rekomendasi</span>
          </div>
        </div>
        
        <h3 className="modal-title">Pengalaman Terbaik di Desktop</h3>
        
        <p className="modal-message">
          SyahStudy dioptimalkan untuk desktop dengan fitur lengkap, tampilan lebih luas, 
          dan pengalaman belajar yang lebih nyaman.
        </p>

        <div className="modal-features">
          <div className="modal-feature-item">
            <div className="feature-dot"></div>
            <span>Interface lebih luas & nyaman</span>
          </div>
          <div className="modal-feature-item">
            <div className="feature-dot"></div>
            <span>Fitur AI lebih responsif</span>
          </div>
          <div className="modal-feature-item">
            <div className="feature-dot"></div>
            <span>Multitasking lebih mudah</span>
          </div>
        </div>
        
        <button onClick={handleClose} className="modal-cta-btn">
          Lanjutkan di Mobile
        </button>
      </div>
    </div>
  );
};
