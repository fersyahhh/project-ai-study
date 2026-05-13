import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Navbar } from '../components/shared/Navbar';
import { HistorySidebar } from '../components/study/HistorySidebar';
import { SubjectSelector } from '../components/study/SubjectSelector';
import { ModeSelector } from '../components/study/ModeSelector';
import { ChatInterface } from '../components/study/ChatInterface';

export const StudyPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--gray-50)', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
        <HistorySidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          marginLeft: 0,
          transition: 'margin-left 0.3s ease',
        }}
        className="main-content">
          {/* Mobile menu button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              position: 'fixed',
              left: '16px',
              bottom: '16px',
              width: '48px',
              height: '48px',
              background: 'var(--blue-600)',
              color: 'var(--white)',
              border: 'none',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
              zIndex: 30,
              transition: 'all 0.2s',
            }}
            className="mobile-menu-btn"
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Menu size={20} />
          </button>

          <SubjectSelector />
          <ModeSelector />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <ChatInterface />
          </div>
        </div>
      </div>
    </div>
  );
};
