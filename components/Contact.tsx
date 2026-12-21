"use client";

import { FormEvent, useState } from "react";
import { person } from "@/lib/data";

type Status = { state: "idle" } | { state: "opened"; gmail: string; mailto: string };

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

  // The visitor reviews and sends the draft in Gmail.
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (data.website) return; // honeypot: bots only
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`);
    const body = encodeURIComponent([
      data.message, "", data.name, data.company, data.email,
    ].filter((line, i) => i !== 3 || line).join("\n"));
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(person.email)}&su=${subject}&body=${body}`;
    const mailto = `mailto:${person.email}?subject=${subject}&body=${body}`;
    setStatus({ state: "opened", gmail, mailto });
    window.location.assign(gmail);
  }

  return (
    <section id="contact" className="section">
      <div className="wrap split">
        <div className="rail">
          <h2>Let’s talk</h2>
          <p>Open to full-time roles and freelance projects. Tell me what you want to measure or fix.</p>
        </div>

        <div className="body">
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
          <form method="post" onSubmit={submit} onChange={() => setStatus({ state: "idle" })}>
            <h3>Write a message</h3>
            <p className="draft-note">Continue to Gmail to review and send your message. You may need to sign in.</p>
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
              <button className="button">Continue to Gmail</button>
              <p className="form-status" role="status">
                {status.state === "opened" && (
                  <>
                    <a href={status.gmail}>Reopen Gmail</a> or{" "}
                    <a href={status.mailto}>open your email app</a>.
                  </>
                )}
              </p>
            </div>
          </form>


        </div>
      </div>
    </section>
  );
}
