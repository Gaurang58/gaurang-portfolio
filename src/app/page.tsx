import {
  ArrowDown,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SiteNav } from "@/components/site-nav";
import { experiences, outcomes, profile, projects, skillGroups } from "@/data/portfolio";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Nottingham", addressCountry: "GB" },
    sameAs: profile.socials.map((social) => social.href),
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Westminster" },
  };

  return (
    <>
      <SiteNav home />
      <main>
        <section className="hero shell" id="about">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orb" aria-hidden="true" />
          <Reveal className="hero-copy">
            <p className="kicker">
              <span>01</span> Full-stack · Cloud · Delivery
            </p>
            <h1>
              Software Engineer building reliable{" "}
              <span className="gradient-text">full-stack and cloud-native systems.</span>
            </h1>
            <p className="hero-summary">{profile.summary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                <Mail size={17} aria-hidden="true" /> Contact me
              </a>
              <a className="button button-secondary" href="/Gaurang-Jagtap-Software-Engineer.pdf" target="_blank">
                <FileText size={17} aria-hidden="true" /> View resume
              </a>
              <a className="text-link" href="/Gaurang-Jagtap-Software-Engineer.pdf" download>
                <Download size={16} aria-hidden="true" /> Download
              </a>
            </div>
          </Reveal>
          <Reveal className="hero-aside" delay={0.15}>
            <div className="system-card">
              <div className="system-card-top">
                <span>ENGINEERING PROFILE</span>
                <span className="status-dot">ONLINE</span>
              </div>
              <div className="system-map">
                <div className="map-node node-app">APP</div>
                <div className="map-line line-one" />
                <div className="map-node node-api">API</div>
                <div className="map-line line-two" />
                <div className="map-node node-cloud">CLOUD</div>
                <div className="map-line line-three" />
                <div className="map-node node-ci">CI/CD</div>
              </div>
              <dl className="system-meta">
                <div><dt>BASE</dt><dd>Nottingham, UK</dd></div>
                <div><dt>FOCUS</dt><dd>End-to-end delivery</dd></div>
                <div><dt>MODE</dt><dd>Build · test · automate</dd></div>
              </dl>
            </div>
          </Reveal>
          <a className="scroll-cue" href="#experience">
            Scroll to explore <ArrowDown size={15} aria-hidden="true" />
          </a>
        </section>

        <section className="outcomes-strip" aria-label="Selected engineering outcomes">
          <div className="shell outcomes-grid">
            {outcomes.map((outcome) => (
              <div className="outcome" key={outcome.label}>
                <strong>{outcome.value}</strong>
                <div><span>{outcome.label}</span><small>{outcome.detail}</small></div>
              </div>
            ))}
          </div>
        </section>

        <section className="section shell" id="experience">
          <Reveal>
            <div className="section-heading">
              <div><p className="kicker"><span>02</span> Experience</p><h2>Engineering across the lifecycle.</h2></div>
              <p>From application services to test environments and release automation, I work where product code meets dependable delivery.</p>
            </div>
          </Reveal>
          <div className="timeline">
            {experiences.map((experience, index) => (
              <Reveal className="timeline-item" key={experience.company} delay={index * 0.08}>
                <div className="timeline-date">{experience.period}</div>
                <div className="timeline-marker"><span /></div>
                <article className="experience-card">
                  <div className="experience-title">
                    <div><h3>{experience.role}</h3><p>{experience.company}</p></div>
                    {experience.location && <span><MapPin size={14} /> {experience.location}</span>}
                  </div>
                  <p className="experience-summary">{experience.summary}</p>
                  <ul>{experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                  <div className="tag-list">{experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section project-section" id="projects">
          <div className="shell">
            <Reveal>
              <div className="section-heading">
                <div><p className="kicker"><span>03</span> Selected work</p><h2>Systems, not just screens.</h2></div>
                <p>Projects selected for the engineering decisions behind them: boundaries, reliability, automation, and clear business behaviour.</p>
              </div>
            </Reveal>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.08}><ProjectCard project={project} /></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section shell" id="skills">
          <Reveal>
            <div className="section-heading">
              <div><p className="kicker"><span>04</span> Capabilities</p><h2>A practical engineering toolkit.</h2></div>
              <p>Tools matter most when they support a clear outcome. These are the areas I use to build, ship, and support software.</p>
            </div>
          </Reveal>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <Reveal className="skill-card" key={group.title} delay={index * 0.06}>
                <p>{group.label}</p>
                <h3>{group.title}</h3>
                <div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="shell">
            <div className="contact-heading">
              <Reveal>
              <p className="kicker"><span>05</span> Contact</p>
              <h2>Let&apos;s build something dependable.</h2>
              </Reveal>
              <Reveal className="contact-copy" delay={0.1}>
                <p>Have a role or project in mind? Send the details here and I&apos;ll receive them directly by email.</p>
                <a className="email-fallback" href={`mailto:${profile.email}`}>Prefer email? {profile.email}</a>
              <div className="social-links">
                {profile.socials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                    {social.label} <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
              </Reveal>
            </div>
            <Reveal className="contact-form-wrap" delay={0.12}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell">
          <span>© {new Date().getFullYear()} Gaurang Jagtap</span>
          <Link href="#about">Back to top ↑</Link>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
