import React from "react";

/**
 * Gold uppercase eyebrow flanked by two 32px hairline rules that fade out
 * away from the text — `— WHAT WE STAND FOR —`.
 */
const RuledEyebrow: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => (
  <div className={`inline-flex items-center gap-3 ${className}`}>
    <span className="d-rule-l" aria-hidden />
    <span className="d-eyebrow">{children}</span>
    <span className="d-rule-r" aria-hidden />
  </div>
);

export default RuledEyebrow;
