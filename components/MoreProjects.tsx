"use client";

import { useState } from "react";

type Item = { title: string; result: string; text: string; tools: string };

/** Secondary projects stay folded away so the key projects get the attention. They remain in the HTML for search engines. */
export default function MoreProjects({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="more-wrap">
      <button type="button" className="button ghost" aria-expanded={open} aria-controls="more-projects" onClick={() => setOpen(!open)}>
        {open ? "Hide other projects" : `Show ${items.length} more projects`}
      </button>
      <ul id="more-projects" className="more" hidden={!open}>
        {items.map((p) => (
          <li key={p.title}>
            <h4>{p.title}</h4>
            <p className="more-result">{p.result}</p>
            <p>{p.text}</p>
            <p className="more-tools">{p.tools}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
