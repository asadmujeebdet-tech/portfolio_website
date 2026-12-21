import { Portrait, Work, Motion } from "@/components/Studio";
import Image from "next/image";
import Contact from "@/components/Contact";
import MoreProjects from "@/components/MoreProjects";
import Header from "@/components/Header";
import {
  awards, certifications, nav, educationHistory, experience, keyProjects, person, projects, proof, skills, strengths, volunteer,
} from "@/lib/data";

const external = { target: "_blank", rel: "noopener" } as const;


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

function TypedName({ name }: { name: string }) {
  // Reserve both lines from first paint and announce the complete name once.
  const split = name.indexOf(" ");
  const lines = split < 0 ? [name] : [name.slice(0, split), name.slice(split + 1)];
  return (
    <h1 aria-label={name} className="typed-name">
      {lines.map((word, line) => (
        <span className="name-line" key={line} aria-hidden="true">
          {Array.from(word + (line === lines.length - 1 ? "." : "")).map((char, i) => (
            <span
              className="name-char"
              key={i}
              style={{ "--position": (line ? split + 1 : 0) + i } as React.CSSProperties}
            >{char}</span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Motion />
        <section id="top" className="intro">
          <div className="wrap cover">
            <div className="identity">
              <p className="availability">Open to work <span> / </span> {person.location}</p>
              <TypedName name={person.name} />
              <p className="discipline">Data Analyst &amp; BI Engineer</p>
              <p className="bio">I study how people use apps, trace changes in ad revenue and build tools that give teams their time back.</p>
              <div className="links">
                <a href="#projects" className="button">Explore my work <span aria-hidden="true">↓</span></a>
                <a href="#contact">Let’s talk <span aria-hidden="true"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 14L14 2M3 2H14V13"/></svg></span></a>
              </div>
            </div>
            <Portrait />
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

        <section id="projects" className="section work">
          <div className="wrap">
            <h2>Selected work<span>.</span></h2>
            <Work items={keyProjects} email={person.email} />
            <MoreProjects items={projects} />
          </div>
        </section>

        <Section id="experience" title="Experience" intro="From traffic analysis to machine learning and mobile analytics.">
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

        <Section id="skills" title="Skills" intro="What I use to turn raw events into reports and working software.">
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

        <Section id="education" title="Education" intro="Computer science, pre-engineering and my graduation thesis.">
          <ol className="edu">
            {educationHistory.map((e) => (
              <li key={e.degree}>
                <div className="edu-row">
                  <div>
                    <h3>{e.degree}</h3>
                    <p>{e.url ? <a href={e.url} {...external}>{e.school}</a> : e.school}</p>
                    <p className="period">{e.period}</p>
                  </div>
                  <div className="edu-result">
                    <div className="edu-meta">
                      <strong>{e.headline}</strong>
                      <span>{e.detail}</span>
                    </div>
                    <span className="grade-seal"><span className="sr">Grade </span>{e.grade}</span>
                  </div>
                </div>
                {e.thesis && (
                  <article id="thesis" className="thesis">
                    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true" fill="none">
                      <path d="M5 6h34v26H19l-9 7v-7H5Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                      <path d="M14 25v-6m8 6V12m8 13v-9" stroke="currentColor" strokeWidth="4"/>
                    </svg>
                    <div>
                      <span>{e.thesis.result}</span>
                      <h4>{e.thesis.title}</h4>
                      <p>{e.thesis.text}</p>
                      <ul className="tags" aria-label="Thesis tools">
                        {e.thesis.tools.split(", ").map(tool => <li key={tool}>{tool}</li>)}
                      </ul>
                    </div>
                  </article>
                )}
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
