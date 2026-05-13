import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const location = useLocation();

  return (
    <nav style={{
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--gray-200)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '20px',
              fontWeight: '600',
              color: 'var(--gray-900)',
            }}>
              Syah<span style={{ color: 'var(--blue-600)' }}>Study</span>
            </span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Link
              to="/"
              className="underline-blue"
              style={{
                textDecoration: 'none',
                color: location.pathname === '/' ? 'var(--blue-600)' : 'var(--gray-600)',
                fontSize: '14px',
                fontWeight: '500',
                padding: '8px 16px',
                transition: 'color 0.2s',
              }}
            >
              Beranda
            </Link>
            <Link
              to="/study"
              className="btn btn-primary"
              style={{
                textDecoration: 'none',
              }}
            >
              Mulai Belajar
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
