import { useEffect, useState } from 'react';
import { Monitor, X } from 'lucide-react';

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
        
        <div className="modal-icon">
          <Monitor size={32} />
        </div>
        
        <h3 className="modal-title">Rekomendasi Penggunaan</h3>
        
        <p className="modal-message">
          Untuk pengalaman belajar yang optimal dan fitur yang lebih lengkap, 
          kami merekomendasikan mengakses SyahStudy melalui perangkat desktop atau laptop.
        </p>
        
        <button onClick={handleClose} className="btn btn-primary modal-btn">
          Mengerti
        </button>
      </div>
    </div>
  );
};
