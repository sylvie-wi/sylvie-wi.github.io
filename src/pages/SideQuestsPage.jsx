import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import Magnet from '../components/reactbits/Magnet';
import RetroCard from '../components/RetroCard';

const FALLBACK_QUESTS = [
  {
    title: 'Custom CAD & 3D Printed Desk Tools',
    category: '3D Modeling / Fabrication',
    image: 'assets/card-sidequests.png',
    description:
      'Designing functional mechanical brackets, dial housings, and cable routing organizers in CAD, tuned for dimensional accuracy on FDM 3D printers.',
    tags: ['CAD', 'Fusion 360', '3D Printing', 'Functional Design'],
    link: '',
    linkText: '',
  },
  {
    title: 'Retro Audio Synthesis & Chiptunes',
    category: 'Sound Design',
    image: 'assets/card-sidequests.png',
    description:
      'Exploring FM synthesis, vintage square-wave bleeps, and environmental maritime soundscapes for indie game atmospheres and soundtracks.',
    tags: ['Audio', 'Synthesizers', 'Sound Design', 'Atmosphere'],
    link: '',
    linkText: '',
  },
  {
    title: 'Structural Statics & Truss Visualizer',
    category: 'Engineering / Code',
    image: 'assets/card-sidequests.png',
    description:
      'Writing quick computational scripts in Python to calculate member axial forces in 2D bridge trusses using the method of joints and plotting the load distribution.',
    tags: ['Python', 'Mechanics', 'Trusses', 'Statics'],
    link: '',
    linkText: '',
  },
];

const STRIPE_ACCENTS = ['#018a9c', '#ff6a1a', '#faab68', '#62b4b0', '#ff3401'];

const normalizeAssetPath = src => {
  if (!src) return '/assets/card-sidequests.png';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) return src;
  return `/${src}`;
};

export default function SideQuestsPage() {
  const [quests, setQuests] = useState(FALLBACK_QUESTS);

  useEffect(() => {
    document.title = 'Side Quests // Chenuka Wijesundara';
    let active = true;
    fetch('/data/sidequests.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load sidequests.json');
        return res.json();
      })
      .then(data => {
        if (active && Array.isArray(data) && data.length > 0) {
          setQuests(data);
        }
      })
      .catch(() => {
        // Keep fallback cards if fetch fails
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <section className="page-hero">
        <AnimatedContent distance={24} duration={0.6} trigger="load">
          <div className="breadcrumb">
            <Link to="/">HOME</Link> / <span>SIDE QUESTS</span>
          </div>
          <h1 className="page-title" aria-label="Side Quests">
            <DecryptedText
              text="Side Quests"
              animateOn="inViewHover"
              sequential={true}
              speed={40}
              scrambleColor="#faab68"
              encryptedClassName="hero-title-encrypted"
            />
          </h1>

          <div className="page-overview">
            <p>
              Yk you don&apos;t have to have a fixed list of hobbies and interests. Life&apos;s an open world game! You&apos;re free to walk any path you want, and try anything that seems interesting. Here&apos;s some of my wanderings:
            </p>
          </div>
        </AnimatedContent>
      </section>

      <section>
        <div className="section-header">
          <h2 className="section-title">Current &amp; Past Quests</h2>
          <div className="section-line" />
        </div>

        <AnimatedContent
          key={quests.length}
          distance={34}
          duration={0.65}
          stagger={0.1}
          className="cards-grid"
        >
          {quests.map((item, idx) => {
            const accent = STRIPE_ACCENTS[idx % STRIPE_ACCENTS.length];
            return (
              <RetroCard
                key={`${item.title}-${idx}`}
                href={item.link || undefined}
                accent={accent}
                spotlightColor={accent}
                image={normalizeAssetPath(item.image)}
                imageAlt={item.title}
                category={(item.category || 'SIDE QUEST').toUpperCase()}
                title={item.title}
                icon={<Compass size={19} />}
                description={item.description}
                tags={item.tags || []}
                actionText={item.link ? item.linkText || 'Open Link' : undefined}
              />
            );
          })}
        </AnimatedContent>
      </section>

      <div className="page-nav-row">
        <Magnet padding={45} magnetStrength={4}>
          <Link to="/electronics" className="btn-retro btn-secondary">
            ← PREVIOUS: ELECTRONICS
          </Link>
        </Magnet>
        <Magnet padding={45} magnetStrength={4}>
          <Link to="/contact" className="btn-retro btn-primary">
            NEXT: FIND ME HERE →
          </Link>
        </Magnet>
      </div>
    </>
  );
}
