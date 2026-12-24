import { useEffect, useState } from 'react';
import Elias from './components/ui/elias-author-hero.tsx';
import Reveal from './components/Reveal';
import ProjectCard from './components/ProjectCard';
import ClosingTilesSphere from './components/ClosingTilesSphere';
import CardStack from './components/ui/card-stack';
import { profile, collaborators, experience, education, projects, publication, research, skills, credentials, travels } from './data/portfolio';

const Arrow = () => <span aria-hidden="true">↗</span>;

const seoSlides = [
  { title: 'PageSpeed Insights results', detail: 'Desktop Lighthouse scores: 97 performance, 100 accessibility, 100 best practices and 100 SEO.', image: 'images/seo-aqua-08-pagespeed.png', alt: 'Desktop PageSpeed Insights report showing performance 97, accessibility 100, best practices 100 and SEO 100' },
  { title: 'AQUA is on Google', detail: 'Google Search Console confirms the AQUA homepage is indexed and eligible to appear in search results.', image: 'images/seo-aqua-01-indexed.png', alt: 'Google Search Console URL inspection showing the AQUA homepage is on Google and indexed' },
  { title: 'Three months of search growth', detail: 'Search Console performance overview: 65 clicks, 1.02K impressions, 6.4% average CTR and 9.6 average position.', image: 'images/seo-aqua-02-performance.png', alt: 'Three-month AQUA Google Search Console performance chart with 65 clicks and 1.02 thousand impressions' },
  { title: 'A closer look at search activity', detail: 'Hourly Search Console reporting shows clicks, impressions and average search position over the selected 24-hour period.', image: 'images/seo-aqua-03-hourly.png', alt: 'Hourly Google Search Console performance chart for AQUA' },
  { title: 'More pages indexed over time', detail: 'The indexing report shows 32 indexed pages and 9 not indexed pages.', image: 'images/seo-aqua-04-indexing.png', alt: 'Google Search Console page indexing report showing 32 indexed pages and 9 not indexed pages' },
  { title: 'Structured data status', detail: 'The report shows zero invalid items, with no critical issues reported.', image: 'images/seo-aqua-05-structured-data.png', alt: 'Google Search Console unparseable structured data report showing zero invalid items' },
  { title: 'Google Search milestone', detail: 'AQUA reached 40 clicks from Google Search in the past 28 days, as shown in Search Console Achievements.', image: 'images/seo-aqua-06-achievement.png', alt: 'Google Search Console achievement showing 40 Google Search clicks in 28 days' },
  { title: 'Performance and indexing trends', detail: 'Search Console overview combines 65 total web search clicks with the indexed-page trend.', image: 'images/seo-aqua-07-overview.png', alt: 'Google Search Console overview of search clicks and page indexing trends' }
];

const seoCardItems = seoSlides.map((slide) => ({
  id: slide.image,
  title: slide.title,
  imageSrc: `${import.meta.env.BASE_URL}${slide.image}`,
  alt: slide.alt
}));

function TypingText({ text }) {
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleLength(text.length);
      return undefined;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisibleLength(index);
      if (index >= text.length) window.clearInterval(timer);
    }, 16);

    return () => window.clearInterval(timer);
  }, [text]);

  return text.slice(0, visibleLength);
}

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
    <a className="brand" href="#top" aria-label="Sadman home"><img src={`${import.meta.env.BASE_URL}brand-mark.svg`} alt=""/><span>SADMAN<span className="lime">.</span></span></a>
    <button className={`menu-toggle ${open ? 'active' : ''}`} onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}><i/><i/></button>
    <nav className={open ? 'nav-open' : ''}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-contact" href={`mailto:${profile.email}`}>Let’s talk <Arrow/></a></nav>
  </header>;
}

function CollaboratorStrip() {
  return <section className="collaborators" aria-labelledby="collab-title">
    <div className="collab-heading"><span className="eyebrow">TRUSTED ENVIRONMENTS</span><h2 id="collab-title">Organizations & teams</h2><p>Professional experience, collaborations and community leadership.</p></div>
    <div className="logo-grid">{collaborators.map((item, i) => <Reveal key={item.name} delay={i * 65}><a className={`logo-card ${item.tone} ${item.current ? 'current' : ''}`} href={item.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.name} website (opens in a new tab)`}>
      <div className={`logo-frame ${item.name === 'Akij Group' ? 'logo-frame-akij' : ''}`}><img src={item.logo} alt={`${item.name} logo`}/></div>
      <div className="logo-meta"><span>{item.current ? 'CURRENTLY WORKING' : item.context}</span><strong>{item.name}</strong></div>
      {item.current && <b className="current-dot" aria-label="Current workplace"/>}
    </a></Reveal>)}</div>
  </section>;
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [travelIndex, setTravelIndex] = useState(0);
  const [seoIndex, setSeoIndex] = useState(0);
  const [seoDirection, setSeoDirection] = useState(1);
  const activeTravel = travels[travelIndex];
  const activeSeoSlide = seoSlides[seoIndex];
  const moveTravel = (direction) => setTravelIndex((current) => (current + direction + travels.length) % travels.length);
  const moveSeo = (direction) => {
    setSeoDirection(direction);
    setSeoIndex((current) => (current + direction + seoSlides.length) % seoSlides.length);
  };
  const selectSeo = (index) => {
    const forwardDistance = (index - seoIndex + seoSlides.length) % seoSlides.length;
    setSeoDirection(forwardDistance <= seoSlides.length / 2 ? 1 : -1);
    setSeoIndex(index);
  };
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setTravelIndex((current) => (current + 1) % travels.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const nextTravel = travels[(travelIndex + 1) % travels.length];
    const image = new Image();
    image.src = nextTravel.image;
  }, [travelIndex]);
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
    <Elias
      className="sadman-editorial-hero"
      brand={{ name: 'SADMAN.', href: '#top' }}
      navLinks={{
        left: [
          { label: 'About', href: '#about' },
          { label: 'Experience', href: '#experience' }
        ],
        right: [
          { label: 'Search presence', href: '#search-presence' },
          { label: 'Selected work', href: '#work' },
          { label: 'SEO work', href: '#seo' },
          { label: 'Research', href: '#research' }
        ]
      }}
      navCta={{ label: 'Contact', href: '#contact' }}
      navStatus={{ label: 'Open to opportunities', detail: 'Dhaka, Bangladesh' }}
      name={{ first: 'SADMAN', last: 'BIN RASHID' }}
      intro={{
        roles: ['CSE', 'Researcher', 'Brand Communications'],
        headline: ['Technology meets', 'research and creative', 'communication.'],
        description: 'I build thoughtful digital products, explore machine learning research, and shape brand experiences through technology, strategy and creative execution.'
      }}
      portrait={{
        src: `${import.meta.env.BASE_URL}images/sadman-portfolio-portrait.png`,
        width: 969,
        height: 1280,
        alt: 'Sadman Bin Rashid wearing a navy formal suit'
      }}
      books={[
        {
          label: 'FEATURED RESEARCH',
          title: 'NeatNet',
          coverLines: ['NEAT', 'NET'],
          topics: ['Computer Vision', 'Machine Learning', 'Urban Analytics'],
          art: 'days',
          colors: { cover: '#101410', type: '#b7ff00', spine: '#ff1744' },
          chapter: 'Research overview',
          chapterTitle: 'Visual scoring for urban cleanliness',
          text: 'A computer-vision research project exploring how image features and machine-learning models can assess urban cleanliness. The work involved dataset preparation, feature extraction, model development and comparative evaluation.'
        },
        {
          label: 'PUBLISHED RESEARCH',
          title: 'Bangla Rumour Research',
          coverLines: ['BANGLA', 'RUMOUR'],
          topics: ['NLP', 'BanglaBERT', 'Misinformation'],
          art: 'lamp',
          colors: { cover: '#151915', type: '#f1f5ed', spine: '#b7ff00' },
          chapter: 'Research paper',
          chapterTitle: 'Linguistic markers of rumour propagation',
          text: 'A Bangla NLP study investigating linguistic markers associated with rumour propagation, using transformer-based language models and traditional machine-learning approaches. The work was published at EMNLP WiNLP 2026.'
        },
        {
          label: 'SOFTWARE PROJECT',
          title: 'Classroom ToDo',
          coverLines: ['CLASS', 'ROOM', 'TODO'],
          topics: ['Flutter', 'Google APIs', 'Firebase'],
          art: 'path',
          colors: { cover: '#101410', type: '#ff1744', spine: '#b7ff00' },
          chapter: 'Product overview',
          chapterTitle: 'Academic work, better organized',
          text: 'A Flutter productivity application integrating Google Classroom and Drive services with Firebase to retrieve academic tasks and help students stay aware of upcoming deadlines.'
        },
        {
          label: 'CREATIVE DEVELOPMENT',
          title: 'Interactive Car Simulation',
          coverLines: ['INTER', 'ACTIVE', 'MOTION'],
          topics: ['WebGL', 'Three.js', 'Creative Technology'],
          art: 'sunrise',
          colors: { cover: '#151915', type: '#b7ff00', spine: '#ff1744' },
          chapter: 'Build overview',
          chapterTitle: 'A study in light and motion',
          text: 'An interactive computer-graphics experience featuring a car moving along a road with dynamic light projection, built with WebGL and Three.js shaders.'
        }
      ]}
      bookCard={{ href: '#work', open: 'Explore', close: 'Close and show the next project', folio: '01' }}
      letter={{
        eyebrow: 'A NOTE TO THE NEXT ITERATION',
        greeting: 'Dear tomorrow,',
        stamp: 'Seal & send',
        postmark: 'Next version',
        seal: 'S',
        sealing: 'Sealed for the next iteration',
        messages: [
          'I will keep asking better questions before reaching for familiar answers.',
          'I will build things that are useful, considered and grounded in evidence.',
          'I will make room for both technical depth and creative experimentation.',
          'I will measure progress by what I learn and what I make better.'
        ],
        counter: 'Note'
      }}
      socialLinks={[
        { label: 'LinkedIn', href: profile.links.linkedin },
        { label: 'GitHub', href: profile.links.github },
        { label: 'Research paper', href: profile.links.paper }
      ]}
    />
    <main>
      <section className="intro-band">
        <div className="intro-label"><span className="eyebrow">A SHORT INTRODUCTION</span><span>01 / 08</span></div>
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

      <section className="section presence-section" id="search-presence" aria-labelledby="presence-title">
        <div className="presence-inner">
          <Reveal>
            <div className="section-head"><span className="eyebrow">03 — PERSONAL SEARCH PRESENCE</span><span className="section-index">GOOGLE SEARCH · SADMAN BIN RASHID</span></div>
            <div className="presence-layout">
              <figure className="presence-figure">
                <div className="presence-figure-label"><span>SEARCH SNAPSHOT / PERSONAL BRAND</span><span>GOOGLE · WEB</span></div>
                <img src={`${import.meta.env.BASE_URL}images/seo-search-presence.png`} alt="Google search results for Sadman Bin Rashid, showing an AI Overview and results from ACL Anthology, Facebook, and LinkedIn." loading="lazy" decoding="async"/>
                <figcaption><span>One search connects my professional profile, research, and social presence.</span><a href={`${import.meta.env.BASE_URL}images/seo-search-presence.png`} target="_blank" rel="noopener noreferrer">VIEW FULL SCREENSHOT <Arrow/></a></figcaption>
              </figure>
              <div className="presence-copy">
                <h2 className="section-title" id="presence-title">A name that<br/><em>leads back to my work.</em></h2>
                <p>Search results for “Sadman Bin Rashid” bring together my professional background, published research, portfolio, and social profiles. This snapshot shows how those parts of my online presence connect.</p>
                <div className="presence-links" aria-label="Find me online">
                  <a className="presence-link" href="#top"><span>PORTFOLIO</span><strong>My website <Arrow/></strong></a>
                  <a className="presence-link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer"><span>PROFESSIONAL PROFILE</span><strong>LinkedIn <Arrow/></strong></a>
                  <a className="presence-link" href={profile.links.paper} target="_blank" rel="noopener noreferrer"><span>PUBLISHED RESEARCH</span><strong>ACL Anthology <Arrow/></strong></a>
                  <a className="presence-link" href={profile.links.facebook} target="_blank" rel="noopener noreferrer"><span>SOCIAL PROFILE</span><strong>Facebook <Arrow/></strong></a>
                  <a className="presence-link" href={profile.links.github} target="_blank" rel="noopener noreferrer"><span>PROJECTS & CODE</span><strong>GitHub <Arrow/></strong></a>
                </div>
                <p className="presence-note">Search results can change over time and vary by location.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section work-section" id="work">
        <Reveal><div className="section-head"><span className="eyebrow">04 — SELECTED WORK</span><span className="section-index">IDEAS, EXPERIMENTS & BUILDS</span></div><div className="work-intro"><h2 className="section-title">Work with<br/><em>a point of view.</em></h2><p>Selected projects across applied machine learning, language technology, software and creative computing.</p></div></Reveal>
        <div className="project-grid">{projects.map((project, i) => <ProjectCard key={project.number} project={project} index={i}/>)}</div>
      </section>

      <section className="section seo-section" id="seo" aria-labelledby="seo-title">
        <div className="seo-inner">
          <Reveal>
            <div className="section-head"><span className="eyebrow">05 — SEO CASE STUDY</span><span className="section-index">AQUA INNOVATIONS & CO.</span></div>
            <div className="seo-heading"><div><h2 className="section-title" id="seo-title">Making search<br/><em>work visible.</em></h2></div><p>Search performance and site health snapshots from my SEO work for AQUA, captured in Google Search Console and PageSpeed Insights.</p></div>
          </Reveal>
          <div className="seo-carousel" aria-roledescription="carousel" aria-label="AQUA SEO results">
            <div className="seo-slide-meta"><span className="eyebrow">SEO PROGRESS / {String(seoIndex + 1).padStart(2, '0')}</span><span>{String(seoIndex + 1).padStart(2, '0')} / {String(seoSlides.length).padStart(2, '0')}</span></div>
            <CardStack
              className="seo-card-stack"
              items={seoCardItems}
              activeIndex={seoIndex}
              onChangeIndex={selectSeo}
              maxVisible={3}
              cardWidth={960}
              cardHeight={540}
              overlap={0.53}
              spreadDeg={32}
              perspectivePx={1400}
              depthPx={110}
              tiltXDeg={7}
              activeLiftPx={10}
              activeScale={1}
              inactiveScale={0.92}
              autoAdvance
              intervalMs={6000}
              pauseOnHover
              showDots={false}
              renderCard={(item) => <img className="seo-card-image" src={item.imageSrc} alt="" draggable={false} loading="lazy" decoding="async"/>}
            />
            <div className="seo-slide-caption" aria-live="polite">
              <div key={seoIndex} className={`seo-slide-copy seo-slide-copy-${seoDirection === 1 ? 'forward' : 'backward'}`}><h3>{activeSeoSlide.title}</h3><p>{activeSeoSlide.detail}</p></div>
              <div className="seo-controls">
                <button type="button" onClick={() => moveSeo(-1)} aria-label="Previous SEO result">← <span>PREVIOUS</span></button>
                <button type="button" onClick={() => moveSeo(1)} aria-label="Next SEO result"><span>NEXT</span> →</button>
              </div>
            </div>
            <div className="seo-pagination" aria-label="Choose an SEO result">
              {seoSlides.map((slide, index) => <button type="button" key={slide.image} className={index === seoIndex ? 'active' : ''} onClick={() => selectSeo(index)} aria-label={`Show SEO result ${index + 1}: ${slide.title}`} aria-current={index === seoIndex ? 'true' : undefined}/>)}
            </div>
          </div>
        </div>
      </section>

      <section className="research-section" id="research">
        <div className="research-inner">
          <Reveal><div className="section-head"><span className="eyebrow">06 — RESEARCH</span><span className="section-index">QUESTIONS WORTH INVESTIGATING</span></div><h2 className="section-title">Evidence over<br/><em>assumption.</em></h2></Reveal>
          <Reveal className="publication-card"><div className="publication-top"><span><i/> PEER-REVIEWED PUBLICATION</span><span>WI NLP / 2026</span></div><div className="publication-content"><div className="publication-type">ACL<br/><strong>’26</strong></div><div className="publication-main"><h3>{publication.title}</h3><p className="authors">{publication.authors}</p><p className="venue">{publication.venue}<br/>{publication.details}</p><p className="abstract">{publication.abstract}</p><a className="button-link" href={publication.url} target="_blank" rel="noreferrer">Read the paper <Arrow/></a></div></div><div className="publication-foot"><span>DOI: {publication.doi}</span><span>ASSOCIATION FOR COMPUTATIONAL LINGUISTICS</span></div></Reveal>
          <div className="research-secondary">{research.map((item, i) => <Reveal key={item.title} delay={i * 80}><article><span className="eyebrow">{item.type}</span><h3>{item.title}</h3><p>{item.description}</p><div className="tag-list">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article></Reveal>)}</div>
        </div>
      </section>

      <section className="travel-section" id="travel">
        <div className="travel-inner">
          <Reveal>
            <div className="section-head"><span className="eyebrow">07 — BEYOND THE WORK</span><span className="section-index">A FEW STAMPS FROM THE JOURNEY</span></div>
            <div className="travel-heading">
              <div><h2 className="section-title">The world<br/><em>in chapters.</em></h2></div>
              <p>Travel has a way of changing the scale of things. These are places, moments and perspectives I’ve carried home.</p>
            </div>
          </Reveal>
          <div className="travel-carousel" aria-roledescription="carousel" aria-label="Travel destinations">
            <div className="travel-stage">
              <article className={`travel-card travel-${activeTravel.mood}`} key={activeTravel.number}>
                <div className="travel-card-art">
                  <img className="travel-photo" src={activeTravel.image} alt={activeTravel.imageAlt} decoding="async"/>
                  <span className="travel-art-stamp" aria-hidden="true">{activeTravel.stamp}</span>
                  <span className="travel-art-number" aria-hidden="true">{activeTravel.number} / 06</span>
                  <span className="travel-art-coordinate" aria-hidden="true">TRAVEL JOURNAL · DESTINATION VIEW</span>
                </div>
                <div className="travel-card-copy">
                  <div className="travel-card-meta"><span>{activeTravel.region}</span><span>DESTINATION {activeTravel.number}</span></div>
                  <h3><TypingText key={`${activeTravel.number}-title`} text={activeTravel.title}/></h3>
                  <p><TypingText key={`${activeTravel.number}-description`} text={activeTravel.description}/></p>
                  <div className="travel-tags">{activeTravel.highlights.map(place => <span key={place}>{place}</span>)}</div>
                </div>
              </article>
            </div>
            <div className="travel-controls">
              <div className="travel-pagination"><strong>{activeTravel.number}</strong><span>/ 06</span><div className="travel-progress"><i key={travelIndex} style={{width: `${((travelIndex + 1) / travels.length) * 100}%`}}/></div></div>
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
        <Reveal><div className="section-head"><span className="eyebrow">08 — CAPABILITIES</span><span className="section-index">TOOLS ARE ONLY THE START</span></div><div className="skills-layout"><h2 className="section-title">The working<br/><em>toolkit.</em></h2><div className="skills-list">{skills.map((skill, i) => <article key={skill.label}><span>0{i + 1}</span><div><h3>{skill.label}</h3><p>{skill.items}</p></div></article>)}</div></div></Reveal>
        <Reveal className="credentials"><div><span className="eyebrow">RECOGNITION & LEADERSHIP</span>{credentials.map(item => <p key={item}>{item}</p>)}</div><div><span className="eyebrow">LANGUAGES</span><p>Bangla — Native</p><p>English — Advanced (C1)</p><p>Hindi — Upper Intermediate (B2)</p></div></Reveal>
      </section>

      <ClosingTilesSphere/>
    </main>
    <footer className="footer"><a className="brand" href="#top"><img src={`${import.meta.env.BASE_URL}brand-mark.svg`} alt=""/><span>SADMAN<span className="lime">.</span></span></a><span>DESIGNED WITH INTENT · © {new Date().getFullYear()} SADMAN BIN RASHID</span><a href="#top">BACK TO TOP ↑</a></footer>
  </>;
}
