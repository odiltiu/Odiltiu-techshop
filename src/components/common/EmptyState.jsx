export default function EmptyState({ icon = '📭', title, children }) {
  return (
    <div className="shop-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      {children}
    </div>
  );
}
