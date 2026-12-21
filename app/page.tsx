import FunnelDemo from "@/components/FunnelDemo";
import Image from "next/image";
import Contact from "@/components/Contact";
import MoreProjects from "@/components/MoreProjects";
import Header from "@/components/Header";
import {
  awards, certifications, nav, educationHistory, experience, keyProjects, person, projects, proof, skills, strengths, volunteer,
} from "@/lib/data";

const external = { target: "_blank", rel: "noopener" } as const;
const current = experience[0];

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="wrap split">
        <div className="rail">
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
        <div className="body">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section id="top" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="available">Open to full-time roles and freelance projects</p>
              <h1>{person.name}</h1>
              <p className="role">{person.role}</p>
              <p className="lead">
                I track where users drop off across about 50 apps, investigate ad revenue changes
                and automate reporting with GA4, Firebase and Python.
              </p>
              <div className="actions">
                <a className="button" href="#projects">View case studies ↓</a>
                <a className="button ghost" href={person.resume} {...external}>Download résumé</a>
              </div>
              <p className="byline">{current.company} · {person.location}</p>
            </div>

            <div className="hero-photo">
              <Image
                src="/images/asad.webp"
                alt={`Portrait of ${person.name}`}
                width={900}
                height={1200}
                sizes="(max-width: 920px) 260px, 360px"
                priority
              />
            </div>
          </div>

          <div className="wrap spotlight">
            <div>
              <span className="kicker">Featured project · Automation</span>
              <h2>Faster app listing localization</h2>
              <a href="#localization">See the workflow ↓</a>
            </div>
            <div className="time">
              <span className="kicker">Localization time</span>
              <strong>3.5–4 hours → <em>15–20 min</em></strong>
            </div>
          </div>
        </section>

        <section className="proof" aria-label="Results at a glance">
          <ul className="wrap">
            {proof.map((p) => (
              <li key={p.figure}>
                <strong>{p.figure}</strong>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <Section id="projects" title="Case studies" intro="Explore a sample funnel, then see how I automate reporting and app operations.">
          <div className="stack">
            <FunnelDemo />
            {[keyProjects[2], keyProjects[0], keyProjects[1], keyProjects[3]].map((f) => (
              <article key={f.title} id={f === keyProjects[2] ? "localization" : undefined} className="card project">
                <h3>{f.title}</h3>
                <p className="outcome"><span>Outcome</span>{f.result}</p>
                <details open={f === keyProjects[2]}>
                  <summary>How it works</summary>
                  <p>{f.text}</p>
                </details>
                <ul className="tags">{f.tools.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
          <MoreProjects items={projects} />
        </Section>

        <Section id="experience" title="Experience" intro="Where I have worked and what I delivered there.">
          <ol className="jobs">
            {experience.map((job) => (
              <li key={job.company}>
                <div className="job-head">
                  <span className="logo">
                    {job.logo ? <Image src={job.logo.src} alt="" width={job.logo.w} height={job.logo.h} sizes="56px" /> : <b aria-hidden="true">{job.company[0]}</b>}
                  </span>
                  <div className="job-title">
                    <h3>{job.role}</h3>
                    <p><a href={job.url} {...external}>{job.company}</a></p>
                  </div>
                  <p className="period">{job.period}</p>
                </div>
                <ul className="points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills" intro="The tools and methods I use every day.">
          <div className="skill-rows">
            {skills.map((s) => (
              <div key={s.title} className="skill-row">
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <ul className="tags">{s.tools.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
          <h3 className="sub">How I work with people</h3>
          <ul className="strengths">{strengths.map((s) => <li key={s}>{s}</li>)}</ul>
        </Section>

        <Section id="education" title="Education" intro="Academic background and results.">
          <ol className="edu">
            {educationHistory.map((e) => (
              <li key={e.degree}>
                <div>
                  <h3>{e.degree}</h3>
                  {e.school && <p>{e.url ? <a href={e.url} {...external}>{e.school}</a> : e.school}</p>}
                </div>
                <div className="edu-meta">
                  <strong>{e.headline}</strong>
                  <span>{e.detail}, {e.period}</span>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="volunteer" title="Volunteer work" intro="Free training, mentoring and community leadership for people learning data.">
          <div className="stack">
            {volunteer.map((v) => (
              <article key={v.org} className="card volunteer">
                <header className="vol-head">
                  <span className="logo big">
                    <Image src={v.logo.src} alt={`${v.org} logo`} width={v.logo.w} height={v.logo.h} sizes="72px" />
                  </span>
                  <div>
                    <h3>{v.org}</h3>
                    <p className="period">{v.role}, {v.period}</p>
                  </div>
                </header>
                <p className="vol-text">{v.text}</p>
                <div className="vol-media">
                  <Image className="poster" src={v.poster.src} alt={v.poster.alt} width={v.poster.w} height={v.poster.h} sizes="(max-width: 720px) 45vw, 240px" />
                  <Image className="photo" src={v.photo.src} alt={v.photo.alt} width={v.photo.w} height={v.photo.h} sizes="(max-width: 720px) 90vw, 480px" />
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="credentials" title="Credentials" intro="Certificates and awards.">
          <h3 className="sub first">Certifications</h3>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.name}>
                <span><strong>{c.name}</strong>{c.issuer}{c.date && `, ${c.date}`}</span>
                {c.url && <a href={c.url} {...external} aria-label={`Verify ${c.name} certificate`}>Verify</a>}
              </li>
            ))}
          </ul>

          <h3 className="sub">Awards</h3>
          <div className="awards">
            {awards.map((a) => (
              <figure key={a.title} className="card">
                <Image src={a.image} alt={`${a.title} award from ${a.by}`} width={a.w} height={a.h} sizes="220px" />
                <figcaption><strong>{a.title}</strong><span>{a.by}</span></figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="foot-about">
            <h2>{person.name}</h2>
            <p>{person.role}</p>
            <p className="foot-note">Open to full-time roles and freelance projects.</p>
            <a className="button small" href={person.resume} {...external}>Download resume</a>
          </div>
          <nav aria-label="Footer">
            <h2>Navigate</h2>
            <ul className="foot-nav">
              {nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={`mailto:${person.email}`}>{person.email}</a></li>
              <li><a href={person.whatsapp} {...external}>{person.phone}</a></li>
              <li><a href={person.linkedin} {...external}>LinkedIn</a></li>
              <li>{person.location}</li>
            </ul>
          </div>
        </div>
        <div className="wrap footer-base">
          <p>© {new Date().getFullYear()} {person.name}. All rights reserved.</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
