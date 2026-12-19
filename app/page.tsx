import Image from "next/image";
import Contact from "@/components/Contact";
import Counter from "@/components/Counter";
import Header from "@/components/Header";
import {
  awards, certifications, education, experience, keyProjects, person, projects, proof, skills, strengths, volunteer,
} from "@/lib/data";

const external = { target: "_blank", rel: "noopener" } as const;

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
              <h1>I turn raw data into decisions.</h1>
              <p className="lead">
                I’m {person.name}, a data analyst and BI engineer in Multan, Pakistan. I build the app analytics,
                dashboards and automations that show teams what to do next.
              </p>
              <div className="actions">
                <a className="button" href="#contact">Hire me</a>
                <a className="button ghost" href={person.resume} {...external}>Download resume</a>
              </div>
              <p className="hero-mail">
                Or write to <a href={`mailto:${person.email}`}>{person.email}</a>
              </p>
            </div>
            <div className="portrait">
              <Image
                src="/images/asad.webp"
                alt={`Portrait of ${person.name}`}
                width={900}
                height={1200}
                sizes="(max-width: 860px) 80vw, 420px"
                priority
              />
            </div>
          </div>
        </section>

        <section className="proof" aria-label="Results at a glance">
          <ul className="wrap">
            {proof.map((p) => (
              <li key={p.figure}>
                <Counter figure={p.figure} />
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="section">
          <div className="wrap">
            <h2>Key projects</h2>
            <div className="key-grid">
              {keyProjects.map((f) => (
                <article key={f.title} className="key">
                  <p className="result">{f.result}</p>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <ul className="tags">{f.tools.map((t) => <li key={t}>{t}</li>)}</ul>
                </article>
              ))}
            </div>

            <h3 className="more-title">More projects</h3>
            <ul className="more">
              {projects.map((p) => (
                <li key={p.title}>
                  <h4>{p.title}</h4>
                  <p className="more-result">{p.result}</p>
                  <p>{p.text}</p>
                  <p className="more-tools">{p.tools}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className="section soft">
          <div className="wrap">
            <h2>Skills</h2>
            <div className="skills">
              {skills.map((s) => (
                <article key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul className="tags">{s.tools.map((t) => <li key={t}>{t}</li>)}</ul>
                </article>
              ))}
            </div>
            <h3 className="also">How I work with people</h3>
            <ul className="strengths">{strengths.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="wrap">
            <h2>Experience</h2>
            <ol className="timeline">
              {experience.map((job) => (
                <li key={job.company}>
                  <p className="period">{job.period}</p>
                  <div>
                    <div className="job-head">
                      {job.logo && (
                        <span className="logo">
                          <Image src={job.logo.src} alt="" width={job.logo.w} height={job.logo.h} sizes="56px" />
                        </span>
                      )}
                      <div>
                        <h3>{job.role}</h3>
                        <p className="company"><a href={job.url} {...external}>{job.company}</a></p>
                      </div>
                    </div>
                    <ul className="points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="volunteer" className="section soft">
          <div className="wrap">
            <h2>Volunteer work and community leadership</h2>
            <p className="section-lead">I teach data skills for free, through fellowships, workshops and mentoring.</p>
            <div className="volunteer">
              {volunteer.map((v) => (
                <article key={v.org}>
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
                    <Image className="poster" src={v.poster.src} alt={v.poster.alt} width={v.poster.w} height={v.poster.h} sizes="(max-width: 760px) 45vw, 240px" />
                    <Image className="photo" src={v.photo.src} alt={v.photo.alt} width={v.photo.w} height={v.photo.h} sizes="(max-width: 760px) 90vw, 460px" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="credentials" className="section">
          <div className="wrap">
            <h2>Recognized and certified</h2>
            <div className="cred-grid">
              <div className="awards">
                {awards.map((a) => (
                  <figure key={a.title}>
                    <Image src={a.image} alt={`${a.title} award from ${a.by}`} width={a.w} height={a.h} sizes="200px" />
                    <figcaption><strong>{a.title}</strong><span>{a.by}</span></figcaption>
                  </figure>
                ))}
              </div>
              <div>
                <ul className="certs">
                  {certifications.map((c) => (
                    <li key={c.name}>
                      <span><strong>{c.name}</strong>{c.issuer}{c.date && `, ${c.date}`}</span>
                      {c.url && <a href={c.url} {...external} aria-label={`Verify ${c.name} certificate`}>Verify</a>}
                    </li>
                  ))}
                </ul>
                <div className="education">
                  <h3>{education.degree}</h3>
                  <p><a href={education.url} {...external}>{education.school}</a>, {education.period}. GPA {education.gpa}.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <p>{person.name}, {person.role}. {person.location}.</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
