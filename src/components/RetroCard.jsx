import { Link } from 'react-router-dom';
import SpotlightCard from './reactbits/SpotlightCard';
import GlareHover from './reactbits/GlareHover';

export default function RetroCard({
  to,
  href,
  accent = '#ff6a1a',
  spotlightColor,
  image,
  imageAlt,
  category,
  title,
  icon,
  description,
  tags = [],
  actionText,
}) {
  const cardInner = (
    <SpotlightCard
      className="retro-card"
      spotlightColor={spotlightColor || accent}
      intensity={0.22}
      spotlightSize={270}
      borderGlow={0.85}
      proximity={90}
      flare={true}
      grain={0.12}
      style={{ '--card-accent': accent }}
    >
      <div className="card-top-stripe" style={{ background: accent }} />

      {image && (
        <div className="card-media">
          <GlareHover
            width="100%"
            height="100%"
            glareColor="#ffe9b7"
            glareOpacity={0.32}
            glareAngle={-35}
            glareSize={36}
            variant="twin"
            transitionDuration={650}
            rimGlint={false}
          >
            <img src={image} alt={imageAlt || title} loading="lazy" />
          </GlareHover>
        </div>
      )}

      <div className="card-body">
        {category && <span className="card-category">{category}</span>}
        <h3 className="card-title">
          <span>{title}</span>
          {icon && (
            <span className="card-icon-badge" style={{ color: accent }}>
              {icon}
            </span>
          )}
        </h3>
        <p className="card-desc">{description}</p>

        {tags.length > 0 && (
          <div className="card-tags">
            {tags.map(tag => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {actionText && (
          <div className="card-arrow">
            <span>{actionText}</span>
            <span className="card-arrow-glyph">→</span>
          </div>
        )}
      </div>
    </SpotlightCard>
  );

  if (to) {
    return (
      <Link to={to} className="retro-card-link">
        {cardInner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="retro-card-link">
        {cardInner}
      </a>
    );
  }

  return cardInner;
}
