function QuickActionCard({ icon, title, subtitle }) {
  return (
    <div className="quick-action-card">
      <div className="quick-action-icon">{icon}</div>
      <div className="quick-action-content">
        <h5>{title}</h5>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

export default QuickActionCard;