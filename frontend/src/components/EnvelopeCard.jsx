const ARC_LENGTH = 192.7; // Total pixel length of the 240-degree SVG arc

export default function EnvelopeCard({ category, max, spent, color }) {
  // =========================================================================
  // TODO #3 (JS / Math): Compute the gauge values
  // 1. `remaining`: max - spent
  // 2. `fillPercent`: (spent / max) * 100, clamped between 0 and 100
  //    Hint: Math.min(Math.max((spent / max) * 100, 0), 100)
  // 3. `isOverBudget`: true if spent > max
  // =========================================================================
  const remaining = max - spent;
  const fillPercent = Math.min(Math.max((spent / max) * 100, 0), 100); // Replace this
  const isOverBudget =  spent >  max; // Replace this

  // Converts fillPercent (0–100) into the SVG stroke offset (192.7 = empty, 0 = full)
  const dashOffset = ARC_LENGTH - (fillPercent / 100) * ARC_LENGTH;
  const activeColor = isOverBudget ? "#e63946" : color;

  return (
    <article className={`envelope-card ${isOverBudget ? "over-budget" : ""}`}>
      <div className="envelope-top">
        <span className="envelope-name">{category}</span>
        <span className="envelope-stamp">MAX ${max}</span>
      </div>

      {/* Semi-Circular Arc Gauge */}
      <div className="gauge-wrapper">
        <svg viewBox="0 0 120 96" className="gauge-svg">
          {/* Background Grey Track */}
          <path
            d="M 20.16 85 A 46 46 0 1 1 99.84 85"
            className="gauge-track"
          />
          {/* Colored Progress Arc */}
          <path
            d="M 20.16 85 A 46 46 0 1 1 99.84 85"
            className="gauge-progress"
            style={{
              stroke: activeColor,
              strokeDasharray: ARC_LENGTH,
              strokeDashoffset: dashOffset,
            }}
          />
        </svg>

        {/* Center Readout */}
        <div className="gauge-center">
          <span className="gauge-label">SPENT</span>
          <strong className="gauge-amount">${spent.toFixed(2)}</strong>
          <span className="gauge-remaining" style={{ color: activeColor }}>
            {isOverBudget
              ? `$${Math.abs(remaining).toFixed(2)} over`
              : `$${remaining.toFixed(2)} left`}
          </span>
        </div>
      </div>
    </article>
  );
}