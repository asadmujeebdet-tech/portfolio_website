"use client";

import { FormEvent, useState } from "react";
import { person } from "@/lib/data";

type Status = { state: "idle" } | { state: "opened"; mailto: string };

export default function Contact() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  }

  // Sends the message by opening the visitor's email app with everything filled in, addressed to me.
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (data.website) return; // honeypot: bots only
    const lines = [data.message, "", `${data.name}${data.company ? `, ${data.company}` : ""}`, data.email];
    const mailto = `mailto:${person.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${data.name}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setStatus({ state: "opened", mailto });
    window.location.href = mailto;
  }

  return (
    <section id="contact" className="section">
      <div className="wrap split">
        <div className="rail">
          <h2>Let’s talk</h2>
          <p>Open to full-time roles and freelance projects. Tell me what you want to measure or fix.</p>
        </div>

        <div className="body">
          <form onSubmit={submit}>
            <div className="field-row">
              <label>
                Your name
                <input name="name" autoComplete="name" required maxLength={100} />
              </label>
              <label>
                Work email
                <input name="email" type="email" autoComplete="email" required maxLength={200} />
              </label>
            </div>
            <label>
              Company (optional)
              <input name="company" autoComplete="organization" maxLength={150} />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required maxLength={1500} />
            </label>
            {/* Hidden from people; bots fill it in. */}
            <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="form-foot">
              <button className="button">Send by email</button>
              <p className="form-status" role="status">
                {status.state === "opened" && (
                  <>
                    Your email app should open with the message ready. If it didn’t,{" "}
                    <a href={status.mailto}>click here</a> or write to {person.email}.
                  </>
                )}
              </p>
            </div>
          </form>

          <ul className="channels">
            <li>
              <span>Email</span>
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
            </li>
            <li>
              <span>WhatsApp</span>
              <a href={person.whatsapp} target="_blank" rel="noopener">{person.phone}</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={person.linkedin} target="_blank" rel="noopener">linkedin.com/in/asadmujeeb</a>
            </li>
            <li>
              <span>Resume</span>
              <a href={person.resume} target="_blank" rel="noopener">Download PDF</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
