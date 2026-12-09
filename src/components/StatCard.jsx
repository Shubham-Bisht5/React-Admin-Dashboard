export default function StatCard({ title, value, change, icon, tone, note }) {
  return (
    <article className="stat-card">
      <div className="stat-top"><span>{title}</span><span className={`stat-icon ${tone}`}>{icon}</span></div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot"><span className="positive">↗ {change}</span><span>{note}</span></div>
    </article>
  );
}
