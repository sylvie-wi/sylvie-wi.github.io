import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Box, Clapperboard, Github, Palette, Youtube } from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import PixelCard from '../components/reactbits/PixelCard';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import Magnet from '../components/reactbits/Magnet';
import { PROJECT_CHANNELS } from '../data/socials';

const CHANNEL_ICONS = {
  github: <Github size={20} />,
  artstation: <Palette size={20} />,
  sketchfab: <Box size={20} />,
  youtube: <Youtube size={20} />,
  tiktok: <Clapperboard size={20} />,
};

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Find Me Here // Chenuka Wijesundara';
  }, []);

  return (
    <>
      <section className="page-hero">
        <AnimatedContent distance={24} duration={0.6} trigger="load">
          <div className="breadcrumb">
            <Link to="/">HOME</Link> / <span>FIND ME HERE</span>
          </div>
          <h1 className="page-title" aria-label="Find Me Here">
            <DecryptedText
              text="Find Me Here"
              animateOn="inViewHover"
              sequential={true}
              speed={40}
              scrambleColor="#ff6a1a"
              encryptedClassName="hero-title-encrypted"
            />
          </h1>
          <p className="page-overview">
            This is where I post updates, dev logs, 3D models, and experiments about my projects across the web:
          </p>
        </AnimatedContent>
      </section>

      {/* Interactive PixelCard Grid */}
      <AnimatedContent distance={34} duration={0.65} stagger={0.09} className="cards-grid">
        {PROJECT_CHANNELS.map(channel => (
          <a
            key={channel.id}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-social-link"
          >
            <PixelCard
              className="pixel-social-card"
              colors={channel.pixelColors}
              glowColor={channel.accent}
              gap={7}
              speed={42}
              pixelSize={2.4}
              opacity={0.48}
              spotlight={0.55}
              glow={0.45}
              clickPulse={true}
              style={{ '--card-accent': channel.accent }}
            >
              <div className="pixel-social-inner">
                <div className="card-top-stripe" style={{ background: channel.accent }} />
                <div className="card-body">
                  <span className="card-category">{channel.category}</span>
                  <h3 className="card-title">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                      <span style={{ color: channel.accent, display: 'inline-flex' }}>
                        {CHANNEL_ICONS[channel.icon]}
                      </span>
                      <span>{channel.name}</span>
                    </span>
                    <ArrowUpRight size={18} style={{ color: channel.accent }} />
                  </h3>
                  <p className="card-desc">{channel.description}</p>
                  <div className="card-arrow">
                    <span>{channel.handle}</span>
                    <span className="card-arrow-glyph">→</span>
                  </div>
                </div>
              </div>
            </PixelCard>
          </a>
        ))}
      </AnimatedContent>

      <div className="page-nav-row">
        <Magnet padding={45} magnetStrength={4}>
          <Link to="/" className="btn-retro btn-secondary">
            ← BACK TO HOME
          </Link>
        </Magnet>
      </div>
    </>
  );
}
