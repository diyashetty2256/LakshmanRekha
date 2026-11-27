export default function FeatureCard({
  icon: Icon,
  eyebrow,
  title,
  description,
  className = "",
  badge,
}) {
  return (
    <article className={`feature-card ${className}`.trim()}>
      <div className="feature-card__top">
        <span className="feature-card__icon">
          <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
        </span>
        {badge && <span className="feature-card__badge">{badge}</span>}
      </div>
      {eyebrow && <p className="eyebrow feature-card__eyebrow">{eyebrow}</p>}
      <h3>{title}</h3>
      <p className="feature-card__description">{description}</p>
    </article>
  );
}
