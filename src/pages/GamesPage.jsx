import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Waves from '../components/reactbits/Waves';
import DecryptedText from '../components/reactbits/DecryptedText';
import GradientText from '../components/reactbits/GradientText';
import StarBorder from '../components/reactbits/StarBorder';
import CountUp from '../components/reactbits/CountUp';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import TiltedCard from '../components/reactbits/TiltedCard';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import Magnet from '../components/reactbits/Magnet';

export default function GamesPage() {
  useEffect(() => {
    document.title = 'Game Dev // Chenuka Wijesundara';
  }, []);

  return (
    <>
      {/* Hero Panel with Interactive WebGL2 Ocean Waves */}
      <AnimatedContent distance={24} duration={0.6} trigger="load">
        <section className="waves-hero-panel">
          <div className="waves-hero-bg" aria-hidden="true">
            <Waves
              lineColor="#018a9c"
              accentColor="#ff6a1a"
              spacing={16}
              lineWidth={1.3}
              amplitude={26}
              scale={1.1}
              speed={0.8}
              mouseInteraction={true}
              mouseRadius={180}
              mouseStrength={1.2}
              clickRipple={true}
              opacity={0.9}
              fade={0.18}
            />
          </div>

          <div className="waves-hero-inner">
            <div className="breadcrumb">
              <Link to="/">HOME</Link> / <span>GAME-DEV</span>
            </div>

            {/* Sylvie Interactive Logo & Studio Banner */}
            <StarBorder
              as="div"
              className="studio-banner-star"
              color="#62b4b0"
              trailColor="#ff6a1a"
              backgroundColor="rgba(2, 14, 36, 0.85)"
              textColor="#ffe9b7"
              borderColor="rgba(98, 180, 176, 0.5)"
              radius={8}
              thickness={2}
              stars={2}
              duration={4.5}
              sparkle={true}
            >
              <div className="studio-banner-content">
                <img
                  src="/assets/sylvie-logo.png"
                  alt="Sylvie Interactive Logo"
                  className="studio-logo"
                />
                <div>
                  <div className="studio-title">
                    <GradientText
                      colors={['#ffe9b7', '#faab68', '#ff6a1a', '#62b4b0', '#ffe9b7']}
                      animationSpeed={6}
                    >
                      Sylvie Interactive
                    </GradientText>
                  </div>
                  <div className="studio-subtitle">Indie Game Development &amp; Systems</div>
                </div>

                <div className="studio-stat-pill" title="Years building games">
                  <span className="studio-stat-num">
                    <CountUp to={6} from={0} duration={1.4} mode="roll" suffix="+" trigger="load" />
                  </span>
                  <span>YRS MAKING GAMES</span>
                </div>
              </div>
            </StarBorder>

            <h1 className="page-title" aria-label="Game Development">
              <DecryptedText
                text="Game Development"
                animateOn="inViewHover"
                sequential={true}
                speed={40}
                scrambleColor="#ff6a1a"
                encryptedClassName="hero-title-encrypted"
              />
            </h1>

            <div className="page-overview">
              <p>
                I like to make games. To be able to write my own stories, add my little touches, place an island wherever I want to, spend days making trees, and grass, and cliffs to decorate that world, and finally, to let someone else explore and enjoy what I&apos;ve made.
              </p>
              <p>
                I&apos;ve been learning and exploring this side for about 6 years now, and I don&apos;t see any sign of me ever stopping, at least not anytime soon. Down below you can take a look at what I&apos;ve been working on. Please mind that these are all works in progress!
              </p>
            </div>
          </div>
        </section>
      </AnimatedContent>

      {/* Current Project Section */}
      <section>
        <div className="section-header">
          <h2 className="section-title">Current project</h2>
          <div className="section-line" />
        </div>

        <AnimatedContent distance={34} duration={0.65} className="cards-grid cards-grid--single">
          <SpotlightCard
            className="featured-project-shell"
            spotlightColor="#ff6a1a"
            intensity={0.2}
            spotlightSize={360}
            borderGlow={0.85}
            flare={true}
          >
            <div className="card-top-stripe" style={{ background: 'var(--retro-orange)' }} />

            <div className="featured-tilted-wrap">
              <div className="featured-tilted-frame">
                <TiltedCard
                  imageSrc="/assets/project-pirate.png"
                  altText="Pirate Exploration Game Screenshot"
                  captionText="Work In Progress — Godot 4"
                  containerHeight="100%"
                  containerWidth="100%"
                  imageHeight="100%"
                  imageWidth="100%"
                  rotateAmplitude={8}
                  scaleOnHover={1.03}
                  showTooltip={true}
                  displayOverlayContent={true}
                  glare={0.45}
                  glareColor="#ffe9b7"
                  radius={8}
                  overlayContent={
                    <div className="tilted-overlay-badge">
                      WORK IN PROGRESS · GODOT 4
                    </div>
                  }
                />
              </div>
            </div>

            <div className="card-body">
              <span className="card-category">IN ACTIVE DEVELOPMENT</span>
              <h3 className="card-title" style={{ fontSize: '1.45rem' }}>
                Pirate Exploration &amp; Sailing Project
              </h3>
              <p className="card-desc" style={{ fontSize: '1.05rem', lineHeight: 1.75 }}>
                An open-ocean sailing game focusing on physics-based ship navigation, island exploration, and natural weather systems. Features a custom volumetric sky shader that models localized 3D thunderstorm anvil clouds, realistic wind-driven waves, and buoyant hull mechanics—optimized to run smoothly on Godot 4&apos;s lightweight Compatibility renderer.
              </p>
              <div className="card-tags">
                <span className="tag">Godot 4</span>
                <span className="tag">GDScript</span>
                <span className="tag">Volumetric Sky Shader</span>
                <span className="tag">Ocean Buoyancy</span>
                <span className="tag">Compatibility Renderer</span>
              </div>
            </div>
          </SpotlightCard>
        </AnimatedContent>
      </section>

      {/* Bottom Navigation */}
      <div className="page-nav-row">
        <Magnet padding={45} magnetStrength={4}>
          <Link to="/" className="btn-retro btn-secondary">
            ← BACK TO HOME
          </Link>
        </Magnet>
        <Magnet padding={45} magnetStrength={4}>
          <Link to="/electronics" className="btn-retro btn-primary">
            EXPLORE ELECTRONICS →
          </Link>
        </Magnet>
      </div>
    </>
  );
}
