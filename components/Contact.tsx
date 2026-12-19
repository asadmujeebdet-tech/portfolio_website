"use client";

import { FormEvent, useState } from "react";
import { person } from "@/lib/data";

type Status = { state: "idle" | "sending" | "sent" } | { state: "failed"; mailto: string };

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

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ state: "sending" });
    try {
      if (data.website) { form.reset(); setStatus({ state: "sent" }); return; } // honeypot: bots only
      const res = await fetch(`https://formsubmit.co/ajax/${person.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          company: data.company || "not given",
          message: data.message,
          _subject: `Portfolio enquiry from ${data.name}`,
          _replyto: data.email,
          _captcha: "false",
          _template: "table",
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || String(result.success) !== "true") throw new Error(String(res.status));
      form.reset();
      setStatus({ state: "sent" });
    } catch {
      const body = `${data.message}\n\n${data.name}\n${data.email}`;
      setStatus({
        state: "failed",
        mailto: `mailto:${person.email}?subject=${encodeURIComponent("Opportunity for Asad")}&body=${encodeURIComponent(body)}`,
      });
    }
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
              <textarea name="message" rows={5} required maxLength={4000} />
            </label>
            {/* Hidden from people; bots fill it in. */}
            <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="form-foot">
              <button className="button" disabled={status.state === "sending"}>
                {status.state === "sending" ? "Sending…" : "Send message"}
              </button>
              <p className="form-status" role="status">
                {status.state === "sent" && "Message sent. I’ll reply to the email you gave."}
                {status.state === "failed" && (
                  <>
                    The form couldn’t send. <a href={status.mailto}>Send this message from your email app</a> instead.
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
