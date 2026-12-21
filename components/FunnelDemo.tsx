"use client";

import { useState } from "react";

const stages = ["App opened", "Scanner opened", "Page captured", "PDF saved"];
const samples = { Online: [2400, 1800, 1140, 960], Offline: [800, 480, 400, 280] };

export default function FunnelDemo() {
  const [mode, setMode] = useState<keyof typeof samples>("Online");
  const counts = samples[mode];
  const losses = counts.slice(1).map((value, i) => 1 - value / counts[i]);
  const largest = losses.indexOf(Math.max(...losses));
  return (
    <article className="card project demo">
      <span className="kicker">Interactive demo · Sample data</span>
      <h3>PDF scanner conversion funnel</h3>
      <p>Compare how many users reach each step when connected or offline.</p>
      <div className="modes" role="group" aria-label="Connection type">
        {(["Online", "Offline"] as const).map((option) => (
          <button key={option} type="button" aria-pressed={mode === option} onClick={() => setMode(option)}>{option}</button>
        ))}
      </div>
      <ol className="funnel">
        {counts.map((count, i) => (
          <li key={stages[i]}>
            <span>{stages[i]}</span>
            <div aria-hidden="true"><i style={{ width: (100 * count / counts[0]) + "%" }} /></div>
            <strong>{count.toLocaleString("en-US")}</strong>
          </li>
        ))}
      </ol>
      <p className="outcome" aria-live="polite" aria-atomic="true">
        <span>{mode} · {Math.round(100 * counts[3] / counts[0])}% saved a PDF</span>
        Largest drop · {Math.round(losses[largest] * 100)}% of users left between “{stages[largest]}” and “{stages[largest + 1]}”.
      </p>
      <p>{mode === "Online" ? "I’d check camera permission denials and camera startup errors before changing the capture screen." : "I’d check whether the scanner waits for a network request before opening."}</p>
    </article>
  );
}
