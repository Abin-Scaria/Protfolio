"use client";

import { useState } from "react";

export default function MotionToggle() {
  const [paused, setPaused] = useState(false);
  const label = paused ? "Resume background motion" : "Pause background motion";

  return (
    <button className="motion-toggle" type="button" aria-label={label} title={label}
      data-paused={paused} onClick={() => setPaused(!paused)}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M4 2 14 8 4 14Z" : "M4 3h2.5v10H4zM9.5 3H12v10H9.5z"} />
      </svg>
    </button>
  );
}
