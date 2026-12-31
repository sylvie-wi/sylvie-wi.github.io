import { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import ClickSpark from './reactbits/ClickSpark';
import DotGrid from './reactbits/DotGrid';

const NAV_ITEMS = [
  { to: '/', label: '[HOME]', end: true },
  { to: '/games', label: '[GAME-DEV]' },
  { to: '/electronics', label: '[ELECTRONICS]' },
  { to: '/sidequests', label: '[SIDE QUESTS]' },
  { to: '/contact', label: '[CONTACT]' },
];

export default function Layout({ children }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <ClickSpark
      sparkColor={['#ff6a1a', '#ffe9b7', '#62b4b0', '#faab68', '#ff3401']}
      sparkSize={12}
      sparkRadius={28}
      sparkCount={9}
      sparkWidth={2.2}
      duration={460}
      shape="streak"
      glow={0.55}
      ring={true}
    >
      <div className="site-shell">
        {/* Global Interactive WebGL2 Engineering Dot Grid */}
        <div className="bg-dotgrid-layer" aria-hidden="true">
          <DotGrid
            dotSize={3.6}
            gap={30}
            baseColor="#0f3c6e"
            activeColor="#ff6a1a"
            proximity={155}
            strength={0.95}
            bounce={0.55}
            tension={0.35}
            returnDuration={0.9}
            shockRadius={280}
            shockStrength={4.2}
            swell={1.0}
            stretch={0.5}
            glow={0.65}
            shape="square"
            opacity={0.78}
            fade={0.18}
            intro={true}
            mouseInteraction={true}
            clickShock={true}
          />
        </div>

        <div className="site-content-layer">
          {/* Pinned 7-Stripe Retro Ribbon + Sticky Header */}
          <header className="site-header">
            <div className="retro-ribbon" aria-hidden="true">
              <div className="stripe stripe-1" />
              <div className="stripe stripe-2" />
              <div className="stripe stripe-3" />
              <div className="stripe stripe-4" />
              <div className="stripe stripe-5" />
              <div className="stripe stripe-6" />
              <div className="stripe stripe-7" />
            </div>

            <div className="container">
              <nav className="nav-bar" aria-label="Primary">
                <Link to="/" className="brand-block">
                  <span className="brand-name">Chenuka Wijesundara</span>
                </Link>

                <ul className="nav-links">
                  {NAV_ITEMS.map(item => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </header>

          {/* Main Route Content */}
          <main className="container">{children}</main>

          {/* Footer */}
          <footer className="site-footer">
            <div className="container">
              <div className="footer-content">
                <div className="footer-info">
                  CHENUKA WIJESUNDARA · HOSTED ON GITHUB PAGES · NO TRACKERS · JUST VIBES
                </div>
                <button
                  type="button"
                  className="footer-back-top"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  BACK TO TOP ↑
                </button>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </ClickSpark>
  );
}
