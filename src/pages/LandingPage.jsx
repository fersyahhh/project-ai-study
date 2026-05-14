import { Link } from 'react-router-dom';
import { Navbar } from '../components/shared/Navbar';
import { Hero } from '../components/landing/Hero';
import { Features } from '../components/landing/Features';
import { HowItWorks } from '../components/landing/HowItWorks';
import { Examples } from '../components/landing/Examples';

export const LandingPage = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--white)' }}>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Examples />

      <footer style={{
        background: 'var(--gray-900)',
        padding: '48px 24px',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: '600',
              color: 'var(--white)',
            }}>
              Syah<span style={{ color: 'var(--blue-400)' }}>Study</span>
            </span>
          </div>

          <div style={{ display: 'flex', gap: '32px' }}>
            <Link to="/" style={{ textDecoration: 'none', fontSize: '14px', color: 'var(--gray-400)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--white)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--gray-400)'}
            >Beranda</Link>
            <Link to="/study" style={{ textDecoration: 'none', fontSize: '14px', color: 'var(--gray-400)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--white)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--gray-400)'}
            >Mulai Belajar</Link>
          </div>

          <p style={{ fontSize: '14px', color: 'var(--gray-500)' }}>
            © 2026 SyahStudy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
