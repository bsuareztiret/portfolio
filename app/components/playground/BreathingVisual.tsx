export default function BreathingVisual() {
  return (
    <div
      className="breathing-visual"
      role="img"
      aria-label="Animation de respiration : inspiration et expiration"
    >
      {/* Texte visible sur le fond crème */}
      <div className="breathing-label breathing-label--base">
        <span className="breathing-in">IN</span>
        <span className="breathing-out">OUT</span>
      </div>

      {/* Remplissage animé et texte inversé */}
      <div className="breathing-fill">
        <div className="breathing-label breathing-label--filled">
          <span className="breathing-in">IN</span>
          <span className="breathing-out">OUT</span>
        </div>
      </div>

      <span className="breathing-caption">
        BREATHE WITH ME
      </span>
    </div>
  );
}
