import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Boxes,
  Compass,
  Cpu,
  Gamepad2,
  HardHat,
  Layers,
  Radio,
  Sparkles,
  Wrench,
  Zap,
  Github,
  Palette,
  Box,
  Youtube,
  Clapperboard,
} from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import RotatingText from '../components/reactbits/RotatingText';
import Magnet from '../components/reactbits/Magnet';
import StarBorder from '../components/reactbits/StarBorder';
import LogoLoop from '../components/reactbits/LogoLoop';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import RetroCard from '../components/RetroCard';
import { PROJECT_CHANNELS } from '../data/socials';

const MARQUEE_ITEMS = [
  { node: <span className="marquee-pill"><HardHat size={15} color="#faab68" /> Civil Engineering</span>, title: 'Civil Engineering' },
  { node: <span className="marquee-pill"><Gamepad2 size={15} color="#ff6a1a" /> Godot 4</span>, title: 'Godot 4' },
  { node: <span className="marquee-pill"><Sparkles size={15} color="#ffe9b7" /> GLSL Shaders</span>, title: 'GLSL Shaders' },
  { node: <span className="marquee-pill"><Cpu size={15} color="#62b4b0" /> ESP32 & RP2040</span>, title: 'ESP32 & RP2040' },
  { node: <span className="marquee-pill"><Zap size={15} color="#faab68" /> Electronics</span>, title: 'Electronics' },
  { node: <span className="marquee-pill"><Boxes size={15} color="#62b4b0" /> 3D Modeling & CAD</span>, title: '3D Modeling & CAD' },
  { node: <span className="marquee-pill"><Layers size={15} color="#ff6a1a" /> 3D Printing</span>, title: '3D Printing' },
  { node: <span className="marquee-pill"><Compass size={15} color="#ffe9b7" /> Open World Side Quests</span>, title: 'Side Quests' },
];

const CHANNEL_ICONS = {
  github: <Github size={16} />,
  artstation: <Palette size={16} />,
  sketchfab: <Box size={16} />,
  youtube: <Youtube size={16} />,
  tiktok: <Clapperboard size={16} />,
};

export default function HomePage() {
  useEffect(() => {
    document.title = 'Chenuka Wijesundara';
  }, []);

  const scrollToSectors = event => {
    event.preventDefault();
    const el = document.getElementById('sectors');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <AnimatedContent distance={28} duration={0.65} trigger="load">
          <div className="hero-top-row">
            <span className="hero-kicker">// WORKBENCH</span>
            <div className="rotating-badge-wrap">
              <RotatingText
                texts={['CIVIL ENGINEERING', 'GAME DEVELOPMENT', 'ELECTRONICS', 'SIDE QUESTS']}
                effect="flip"
                rotationInterval={2500}
                staggerDuration={0.025}
                splitBy="characters"
              />
            </div>
          </div>

          <div className="hero-name-block">
            <h1 className="hero-title" aria-label="Chenuka Wijesundara">
              <DecryptedText
                text="Chenuka Wijesundara"
                animateOn="inViewHover"
                revealDirection="start"
                sequential={true}
                speed={42}
                maxIterations={12}
                characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+_"
                encryptedClassName="hero-title-encrypted"
                scrambleColor="#ff6a1a"
              />
            </h1>
          </div>

          <div className="hero-story">
            <p>
              I am an undergraduate student in <strong>Civil Engineering</strong>, but I also have a lot of random stuff as hobbies. Making games, meddling with electronics, and any other random thing my friends invite me to.
            </p>
          </div>

          <div className="hero-actions">
            <Magnet padding={55} magnetStrength={4}>
              <StarBorder
                as="a"
                href="#sectors"
                onClick={scrollToSectors}
                className="star-cta"
                color="#ffe9b7"
                trailColor="#ff6a1a"
                backgroundColor="#ff6a1a"
                textColor="#ffffff"
                borderColor="#ffe9b7"
                radius={5}
                thickness={2}
                stars={2}
                duration={3.4}
                sparkle={true}
              >
                <span>EXPLORE MY PROJECTS ↓</span>
              </StarBorder>
            </Magnet>

            <Magnet padding={55} magnetStrength={4}>
              <Link to="/contact" className="btn-retro btn-secondary">
                <Radio size={16} />
                <span>FIND ME ONLINE</span>
              </Link>
            </Magnet>
          </div>
        </AnimatedContent>
      </section>

      {/* Interactive Retro-Tech Ticker Strip (LogoLoop) */}
      <div className="marquee-band" aria-label="Interests and tools">
        <LogoLoop
          logos={MARQUEE_ITEMS}
          speed={55}
          hoverSpeed={14}
          direction="left"
          gap={20}
          logoHeight={34}
          fadeOut={true}
          fadeOutColor="#020e24"
          scaleOnHover={true}
          draggable={true}
          ariaLabel="Skills and hobbies"
        />
      </div>

      {/* Cards Section: Sectors */}
      <section id="sectors">
        <div className="section-header">
          <h2 className="section-title">Things I Do Outside Civil Engineering</h2>
          <div className="section-line" />
        </div>

        <AnimatedContent distance={36} duration={0.65} stagger={0.12} className="cards-grid">
          <RetroCard
            to="/games"
            accent="#ff6a1a"
            spotlightColor="#ff6a1a"
            image="/assets/card-games.png"
            imageAlt="Game Development Card Preview"
            category="GAME DEVELOPMENT"
            title="Game Development"
            icon={<Gamepad2 size={20} />}
            description="Custom physics-driven mechanics, localized 3D weather systems, and experimental gameplay built in Godot 4."
            tags={['Godot 4', 'GDScript', 'Custom Shaders', '3D Sailing']}
            actionText="Explore Game Dev"
          />

          <RetroCard
            to="/electronics"
            accent="#018a9c"
            spotlightColor="#62b4b0"
            image="/assets/card-electronics.png"
            imageAlt="Electronics Card Preview"
            category="HARDWARE & CIRCUITS"
            title="Electronics"
            icon={<Zap size={20} />}
            description="Microcontroller projects, ESP32 telemetry nodes, custom desk macro controllers, and workbench soldering."
            tags={['ESP32', 'Arduino', 'Sensors', 'Soldering', 'PCB']}
            actionText="Open Electronics Lab"
          />

          <RetroCard
            to="/sidequests"
            accent="#faab68"
            spotlightColor="#faab68"
            image="/assets/card-sidequests.png"
            imageAlt="Side Quests Card Preview"
            category="EXPERIMENTS & PURSUITS"
            title="Side Quests"
            icon={<Wrench size={20} />}
            description="Functional 3D CAD modeling, custom 3D prints, retro audio synthesis, and miscellaneous creative experiments."
            tags={['3D CAD', '3D Printing', 'Sound Design', 'Maker']}
            actionText="View Side Quests"
          />
        </AnimatedContent>
      </section>

      {/* Quick Find Me Here Bar */}
      <AnimatedContent distance={28} duration={0.6}>
        <SpotlightCard
          className="transmissions-bar"
          spotlightColor="#62b4b0"
          intensity={0.18}
          spotlightSize={320}
          borderGlow={0.7}
        >
          <div className="transmissions-header">
            <div className="transmissions-title">
              <Radio size={18} color="#ff6a1a" />
              <span>FIND ME HERE</span>
            </div>
            <Link to="/contact" className="transmissions-more">
              All Project Feeds →
            </Link>
          </div>

          <div className="social-buttons">
            {PROJECT_CHANNELS.map(channel => (
              <Magnet key={channel.id} padding={36} magnetStrength={4}>
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                >
                  <span style={{ color: channel.accent, display: 'inline-flex' }}>
                    {CHANNEL_ICONS[channel.icon]}
                  </span>
                  <span>{channel.name}</span>
                </a>
              </Magnet>
            ))}
          </div>
        </SpotlightCard>
      </AnimatedContent>
    </>
  );
}
