export default function SectionTitle({ kicker, title, subtitle }) {
  return (
    <div className="sectionTitle">
      {kicker && <div className="sectionTitle__kicker">{kicker}</div>}
      <h2 className="sectionTitle__title">{title}</h2>
      {subtitle && <p className="sectionTitle__subtitle">{subtitle}</p>}
    </div>
  );
}