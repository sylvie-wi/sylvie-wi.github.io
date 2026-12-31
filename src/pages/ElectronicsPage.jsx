import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Sliders } from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import Magnet from '../components/reactbits/Magnet';
import RetroCard from '../components/RetroCard';

export default function ElectronicsPage() {
  useEffect(() => {
    document.title = 'Electronics // Chenuka Wijesundara';
  }, []);

  return (
    <>
      <section className="page-hero">
        <AnimatedContent distance={24} duration={0.6} trigger="load">
          <div className="breadcrumb">
            <Link to="/">HOME</Link> / <span>ELECTRONICS</span>
          </div>
          <h1 className="page-title" aria-label="Electronics and Circuits">
            <DecryptedText
              text="Electronics & Circuits"
              animateOn="inViewHover"
              sequential={true}
              speed={40}
              scrambleColor="#62b4b0"
              encryptedClassName="hero-title-encrypted"
            />
          </h1>

          <div className="page-overview">
            <p>
              I like to mess around with electronics, and sometimes i even make functional things! I&apos;m never bored with tinkering with these. See more info on some of my projects down below:
            </p>
          </div>
        </AnimatedContent>
      </section>

      <section>
        <div className="section-header">
          <h2 className="section-title">Circuits &amp; Builds</h2>
          <div className="section-line" />
        </div>

        <AnimatedContent distance={34} duration={0.65} stagger={0.12} className="cards-grid">
          <RetroCard
            accent="#018a9c"
            spotlightColor="#62b4b0"
            image="/assets/card-electronics.png"
            imageAlt="Desk Media Controller Preview"
            category="BENCH BUILD"
            title="Custom Desk Media & Macro Controller"
            icon={<Sliders size={20} />}
            description="A dedicated physical controller to adjust audio volume, mute Discord, and run programmable macros without alt-tabbing away from work or games. Built with a smooth optical rotary encoder, an I2C OLED display showing status readouts, and tactile mechanical switches."
            tags={['RP2040', 'Rotary Encoder', 'OLED Display', 'Mechanical Switches', 'Custom Enclosure']}
          />

          <RetroCard
            accent="#ff6a1a"
            spotlightColor="#ff6a1a"
            image="/assets/card-electronics.png"
            imageAlt="ESP32 Telemetry Node Preview"
            category="ACTIVE EXPERIMENT"
            title="ESP32 Ambient Telemetry Node"
            icon={<Cpu size={20} />}
            description="A low-power wireless sensor hub that samples ambient room temperature, humidity, and barometric pressure. Operates with power-efficient deep-sleep cycles and broadcasts sensor data over Wi-Fi / MQTT to local network dashboards."
            tags={['ESP32', 'Arduino C++', 'BME280 Sensor', 'MQTT', 'Low Power']}
          />
        </AnimatedContent>
      </section>

      <div className="page-nav-row">
        <Magnet padding={45} magnetStrength={4}>
          <Link to="/games" className="btn-retro btn-secondary">
            ← PREVIOUS: GAME-DEV
          </Link>
        </Magnet>
        <Magnet padding={45} magnetStrength={4}>
          <Link to="/sidequests" className="btn-retro btn-primary">
            NEXT: SIDE QUESTS →
          </Link>
        </Magnet>
      </div>
    </>
  );
}
