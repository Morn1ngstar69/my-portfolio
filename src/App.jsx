import { useEffect, useState } from 'react';
import Reveal from './components/Reveal';
import ProjectCard from './components/ProjectCard';
import { profile, collaborators, experience, education, projects, publication, research, skills, credentials, travels } from './data/portfolio';

const Arrow = () => <span aria-hidden="true">↗</span>;

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [['About', '#about'], ['Experience', '#experience'], ['Selected work', '#work'], ['Research', '#research'], ['Travel', '#travel'], ['Contact', '#contact']];
  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
    <a className="brand" href="#home" aria-label="Sadman home"><img src={`${import.meta.env.BASE_URL}brand-mark.svg`} alt=""/><span>SADMAN<span className="lime">.</span></span></a>
    <button className={`menu-toggle ${open ? 'active' : ''}`} onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}><i/><i/></button>
    <nav className={open ? 'nav-open' : ''}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-contact" href={`mailto:${profile.email}`}>Let’s talk <Arrow/></a></nav>
  </header>;
}

function CollaboratorStrip() {
  return <section className="collaborators" aria-labelledby="collab-title">
    <div className="collab-heading"><span className="eyebrow">TRUSTED ENVIRONMENTS</span><h2 id="collab-title">Organizations & teams</h2><p>Professional experience, collaborations and community leadership.</p></div>
    <div className="logo-grid">{collaborators.map((item, i) => <Reveal key={item.name} delay={i * 65}><article className={`logo-card ${item.tone} ${item.current ? 'current' : ''}`}>
      <div className="logo-frame"><img src={item.logo} alt={`${item.name} logo`}/></div>
      <div className="logo-meta"><span>{item.current ? 'CURRENTLY WORKING' : item.context}</span><strong>{item.name}</strong></div>
      {item.current && <b className="current-dot" aria-label="Current workplace"/>}
    </article></Reveal>)}</div>
  </section>;
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [travelIndex, setTravelIndex] = useState(0);
  const activeTravel = travels[travelIndex];
  const moveTravel = (direction) => setTravelIndex((current) => (current + direction + travels.length) % travels.length);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      const portrait = document.querySelector('.hero-photo');
      if (portrait && !reduce) portrait.style.transform = `translate3d(0, ${Math.min(window.scrollY * 0.075, 46)}px, 0) scale(1.045)`;
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { window.requestAnimationFrame(update); ticking = true; } };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <>
    <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} />
    <Header/>
    <main>
      <section className="hero" id="home">
        <div className="hero-noise"/>
        <div className="hero-photo-wrap"><img className="hero-photo" src={profile.heroImage} alt="Sadman Bin Rashid wearing a dark hoodie, seated in front of a red illuminated installation"/></div>
        <div className="hero-overlay"/>
        <div className="hero-top"><span className="hero-kicker"><i/> PORTFOLIO / 2026</span><span className="hero-location">DHAKA, BANGLADESH</span></div>
        <div className="hero-content">
          <p className="hero-intro"><span className="line-reveal">INDEPENDENT THINKER.</span><span className="line-reveal delay-one">RESEARCH-DRIVEN BUILDER.</span></p>
          <h1 className="hero-name"><span className="name-sad">SAD</span><span className="name-man">MAN<span className="name-period">.</span></span></h1>
          <div className="hero-bottom-content">
            <div className="hero-role"><span className="eyebrow">SADMAN BIN RASHID</span><p>AI researcher <b>·</b> Data science <b>·</b> Creative developer</p></div>
          </div>
        </div>
        <div className="hero-side-note">CURIOUS BY NATURE / PRECISE BY DESIGN</div>
        <div className="hero-index">01 <span>—</span> 06</div>
      </section>

      <section className="intro-band">
        <div className="intro-label"><span className="eyebrow">A SHORT INTRODUCTION</span><span>01 / 06</span></div>
        <p>{profile.intro} <em>From a research question to a working product, I care about the thinking behind the build.</em></p>
      </section>

      <CollaboratorStrip/>

      <section className="signal-marquee" aria-label="Areas of focus">
        <div className="signal-track"><span>RESEARCH <b>✳</b> CREATIVE TECHNOLOGY <b>✳</b> MACHINE LEARNING <b>✳</b> BRAND COMMUNICATIONS <b>✳</b> HUMAN-CENTERED IDEAS <b>✳</b></span><span aria-hidden="true">RESEARCH <b>✳</b> CREATIVE TECHNOLOGY <b>✳</b> MACHINE LEARNING <b>✳</b> BRAND COMMUNICATIONS <b>✳</b> HUMAN-CENTERED IDEAS <b>✳</b></span></div>
      </section>

      <section className="section about-section" id="about">
        <Reveal><div className="section-head"><span className="eyebrow">01 — ABOUT</span><span className="section-index">THE PERSON BEHIND THE WORK</span></div></Reveal>
        <div className="about-grid">
          <Reveal className="about-title"><h2>Curiosity<br/>with a <em>purpose.</em></h2><div className="about-stamp"><span>CS</span><b>+<br/>AI</b></div></Reveal>
          <Reveal className="about-copy" delay={100}><p className="about-lead">I move between analytical problem-solving and creative execution.</p><p>{profile.about}</p><div className="about-facts"><div><strong>2026</strong><span>B.Sc. CSE graduate</span></div><div><strong>WiNLP</strong><span>Published NLP research</span></div><div><strong>Dhaka</strong><span>Bangladesh</span></div></div><a className="text-link" href={profile.links.linkedin} target="_blank" rel="noreferrer">More about my professional journey <Arrow/></a></Reveal>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <Reveal><div className="section-head"><span className="eyebrow">02 — EXPERIENCE</span><span className="section-index">WHERE I'VE CONTRIBUTED</span></div><h2 className="section-title">Experience that<br/><em>shapes perspective.</em></h2></Reveal>
        <div className="experience-layout"><div className="timeline">{experience.map((item, i) => <Reveal key={item.company} delay={i * 100}><article className="timeline-item"><div className="timeline-period">{item.period}</div><div className="timeline-content"><span className="timeline-marker"/><h3>{item.role}</h3><p className="company-line">{item.company} <span>· {item.place}</span></p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div></article></Reveal>)}</div>
        <div className="education-panel"><span className="eyebrow">EDUCATION</span>{education.map((item, i) => <Reveal key={item.period + item.qualification} delay={i * 70}><article className="education-item"><span>{item.period}</span><h3>{item.school}</h3><p>{item.qualification}</p></article></Reveal>)}<div className="award-note"><span>RECOGNITION / 2026</span><strong>Runner-up</strong><p>Undergraduate Research Poster Exhibition · AUST</p></div></div></div>
      </section>

      <section className="proof-rail" aria-label="Selected highlights">
        <div className="proof-item"><strong>01</strong><span>Published research<br/>ACL Anthology · WiNLP</span></div>
        <div className="proof-item"><strong>AI</strong><span>Applied machine learning<br/>Research to implementation</span></div>
        <div className="proof-item"><strong>360°</strong><span>Cross-functional work<br/>Technology & communications</span></div>
        <div className="proof-item"><strong>06</strong><span>Countries explored<br/>Curiosity beyond work</span></div>
      </section>

      <section className="section work-section" id="work">
        <Reveal><div className="section-head"><span className="eyebrow">03 — SELECTED WORK</span><span className="section-index">IDEAS, EXPERIMENTS & BUILDS</span></div><div className="work-intro"><h2 className="section-title">Work with<br/><em>a point of view.</em></h2><p>Selected projects across applied machine learning, language technology, software and creative computing.</p></div></Reveal>
        <div className="project-grid">{projects.map((project, i) => <ProjectCard key={project.number} project={project} index={i}/>)}</div>
      </section>

      <section className="research-section" id="research">
        <div className="research-inner">
          <Reveal><div className="section-head"><span className="eyebrow">04 — RESEARCH</span><span className="section-index">QUESTIONS WORTH INVESTIGATING</span></div><h2 className="section-title">Evidence over<br/><em>assumption.</em></h2></Reveal>
          <Reveal className="publication-card"><div className="publication-top"><span><i/> PEER-REVIEWED PUBLICATION</span><span>WI NLP / 2026</span></div><div className="publication-content"><div className="publication-type">ACL<br/><strong>’26</strong></div><div className="publication-main"><h3>{publication.title}</h3><p className="authors">{publication.authors}</p><p className="venue">{publication.venue}<br/>{publication.details}</p><p className="abstract">{publication.abstract}</p><a className="button-link" href={publication.url} target="_blank" rel="noreferrer">Read the paper <Arrow/></a></div></div><div className="publication-foot"><span>DOI: {publication.doi}</span><span>ASSOCIATION FOR COMPUTATIONAL LINGUISTICS</span></div></Reveal>
          <div className="research-secondary">{research.map((item, i) => <Reveal key={item.title} delay={i * 80}><article><span className="eyebrow">{item.type}</span><h3>{item.title}</h3><p>{item.description}</p><div className="tag-list">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article></Reveal>)}</div>
        </div>
      </section>

      <section className="travel-section" id="travel">
        <div className="travel-inner">
          <Reveal>
            <div className="section-head"><span className="eyebrow">05 — BEYOND THE WORK</span><span className="section-index">A FEW STAMPS FROM THE JOURNEY</span></div>
            <div className="travel-heading">
              <div><h2 className="section-title">The world<br/><em>in chapters.</em></h2></div>
              <p>Travel has a way of changing the scale of things. These are places, moments and perspectives I’ve carried home.</p>
            </div>
          </Reveal>
          <div className="travel-carousel" aria-roledescription="carousel" aria-label="Travel destinations">
            <div className="travel-stage">
              <article className={`travel-card travel-${activeTravel.mood}`} key={activeTravel.number}>
                <div className="travel-card-art">
                  <img className="travel-photo" src={activeTravel.image} alt={activeTravel.imageAlt} loading="lazy" decoding="async"/>
                  <span className="travel-art-stamp" aria-hidden="true">{activeTravel.stamp}</span>
                  <span className="travel-art-number" aria-hidden="true">{activeTravel.number} / 06</span>
                  <span className="travel-art-coordinate" aria-hidden="true">TRAVEL JOURNAL · DESTINATION VIEW</span>
                </div>
                <div className="travel-card-copy">
                  <div className="travel-card-meta"><span>{activeTravel.region}</span><span>DESTINATION {activeTravel.number}</span></div>
                  <h3>{activeTravel.title}</h3>
                  <p>{activeTravel.description}</p>
                  <div className="travel-tags">{activeTravel.highlights.map(place => <span key={place}>{place}</span>)}</div>
                </div>
              </article>
            </div>
            <div className="travel-controls">
              <div className="travel-pagination"><strong>{activeTravel.number}</strong><span>/ 06</span><div className="travel-progress"><i style={{width: `${((travelIndex + 1) / travels.length) * 100}%`}}/></div></div>
              <div className="travel-control-buttons">
                <button type="button" onClick={() => moveTravel(-1)} aria-label="Previous destination">←</button>
                <button type="button" onClick={() => moveTravel(1)} aria-label="Next destination">→</button>
              </div>
            </div>
            <div className="travel-country-list" aria-label="Choose a destination">
              {travels.map((destination, index) => <button type="button" key={destination.number} className={index === travelIndex ? 'active' : ''} onClick={() => setTravelIndex(index)} aria-pressed={index === travelIndex}>{destination.country}</button>)}
            </div>
            <p className="travel-live" aria-live="polite">{activeTravel.country}, {activeTravel.region}</p>
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <Reveal><div className="section-head"><span className="eyebrow">06 — CAPABILITIES</span><span className="section-index">TOOLS ARE ONLY THE START</span></div><div className="skills-layout"><h2 className="section-title">The working<br/><em>toolkit.</em></h2><div className="skills-list">{skills.map((skill, i) => <article key={skill.label}><span>0{i + 1}</span><div><h3>{skill.label}</h3><p>{skill.items}</p></div></article>)}</div></div></Reveal>
        <Reveal className="credentials"><div><span className="eyebrow">RECOGNITION & LEADERSHIP</span>{credentials.map(item => <p key={item}>{item}</p>)}</div><div><span className="eyebrow">LANGUAGES</span><p>Bangla — Native</p><p>English — Advanced (C1)</p><p>Hindi — Upper Intermediate (B2)</p></div></Reveal>
      </section>

      <section className="contact-section" id="contact"><div className="contact-glow"/><div className="contact-inner"><Reveal><div className="section-head"><span className="eyebrow">07 — CONTACT</span><span className="section-index">OPEN TO THE RIGHT CONVERSATION</span></div><p className="contact-pre">Have a project, research idea or opportunity in mind?</p><h2>Let's make<br/><em>it meaningful.</em></h2><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <Arrow/></a><div className="contact-bottom"><div><span>{profile.location}</span><a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a></div><div className="social-links"><a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow/></a><a href={profile.links.github} target="_blank" rel="noreferrer">GitHub <Arrow/></a><a href={profile.links.facebook} target="_blank" rel="noreferrer">Facebook <Arrow/></a></div></div></Reveal></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><img src={`${import.meta.env.BASE_URL}brand-mark.svg`} alt=""/><span>SADMAN<span className="lime">.</span></span></a><span>DESIGNED WITH INTENT · © {new Date().getFullYear()} SADMAN BIN RASHID</span><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}
