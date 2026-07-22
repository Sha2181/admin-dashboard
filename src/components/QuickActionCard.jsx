function QuickActionCard({ icon, title, subtitle, color, onClick }) {
  return (
    <div
      className="quick-action-card"
      onClick={onClick}
      style={{ borderTop: `4px solid ${color}` }}
    >
      <div
        className="quick-action-icon"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>

      <div className="quick-action-content">
        <h5>{title}</h5>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

export default QuickActionCard;