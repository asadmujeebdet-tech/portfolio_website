import Image from "next/image";
import Contact from "@/components/Contact";
import Counter from "@/components/Counter";
import SkillSphere from "@/components/SkillSphere";
import DataField from "@/components/DataField";
import Header from "@/components/Header";
import Tilt from "@/components/Tilt";
import {
  awards, certifications, community, education, experience, featured, person, projects, proof, services, strengths, toolbox,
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
              <h1>I turn raw data into decisions.</h1>
              <p className="lead">
                I’m {person.name}, a data analyst and BI engineer in Multan, Pakistan. I build the tracking,
                dashboards and automations that show teams what to do next.
              </p>
              <div className="actions">
                <a className="button" href="#contact">Hire me</a>
                <a className="button ghost" href={person.resume} {...external}>Download resume</a>
              </div>
              <p className="available">Open to full-time roles and freelance projects</p>
            </div>
            <DataField />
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

        <section id="about" className="section">
          <div className="wrap about">
            <Tilt className="portrait" max={7}>
              <Image src="/images/asad.webp" alt="Portrait of Asad Mujeeb" width={900} height={1200} sizes="(max-width: 860px) 80vw, 380px" />
            </Tilt>
            <div>
              <h2>What I can do for your team</h2>
              <div className="services">
                {services.map((s) => (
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
          </div>
        </section>

        <section id="toolbox" className="section toolbox" aria-labelledby="toolbox-title">
          <div className="wrap toolbox-grid">
            <div>
              <h2 id="toolbox-title">The tools behind the results</h2>
              <p className="lead">
                From raw event logs to the dashboard on a CEO’s screen, I work across the whole stack: tracking,
                SQL, modeling, visualization and automation.
              </p>
              <p className="hint">Drag the sphere to spin it.</p>
            </div>
            <SkillSphere tools={toolbox} />
          </div>
        </section>

        <section id="work" className="section work">
          <div className="wrap">
            <h2>Selected work</h2>
            {featured.map((f) => (
              <article key={f.title} className="case">
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <p className="result">{f.result}</p>
                  <ul className="tags">{f.tools.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
                <Tilt className="stack" max={12}>
                  <ol aria-label={`How ${f.title} works`}>
                    {f.flow.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </Tilt>
              </article>
            ))}

            <h3 className="more-title">More projects</h3>
            <ul className="more">
              {projects.map((p) => (
                <li key={p.title}>
                  <Tilt className="card" max={7}>
                    <div>
                      <h4>{p.title}</h4>
                      <p className="more-result">{p.result}</p>
                      <p>{p.text}</p>
                      <p className="more-tools">{p.tools}</p>
                    </div>
                  </Tilt>
                </li>
              ))}
            </ul>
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
                    <h3>{job.role}</h3>
                    <p className="company"><a href={job.url} {...external}>{job.company}</a></p>
                    <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="credentials" className="section credentials">
          <div className="wrap">
            <h2>Recognized and certified</h2>
            <div className="cred-grid">
              <div className="awards">
                {awards.map((a) => (
                  <figure key={a.title}>
                    <Tilt className="award" max={16}>
                      <Image src={a.image} alt={`${a.title} trophy from ${a.by}`} width={a.w} height={a.h} sizes="200px" />
                    </Tilt>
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

        <section id="community" className="section">
          <div className="wrap">
            <h2>Teaching and community</h2>
            <div className="community">
              {community.map((c) => (
                <article key={c.org}>
                  <Image src={c.image} alt={`${c.org} group photo`} width={1200} height={900} sizes="(max-width: 760px) 100vw, 550px" />
                  <h3>{c.org}</h3>
                  <p className="period">{c.role}, {c.period}</p>
                  <p>{c.text}</p>
                </article>
              ))}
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
