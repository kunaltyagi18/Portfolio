'use client';

import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Asterisk,
  CalendarDays,
  Clapperboard,
  Film,
  Instagram,
  Linkedin,
  MapPin,
  Menu,
  MoveUpRight,
  Play,
  Sparkles,
  Video,
  X,
  Youtube,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ContactSection } from './contact';
import {
  contactEmail,
  navigation,
  portfolio,
  press,
  pressIssue,
  projects,
  screenings,
  spaces,
  storyTrailer,
} from './content';
import { FeaturedCollections } from './featured-collections';
import { FilmSpotlight } from './film-spotlight';
import { HeroCameraPoster, HeroCameraStage } from './hero-camera';
import { ProductionFAQ } from './home-additions';
import { PortfolioDialog, type PortfolioModal } from './portfolio-dialog';
import {
  ActionButton,
  ActionLink,
  AnimatedTitle,
  Brand,
  Eyebrow,
  FilmImage,
  SectionTitle,
} from './portfolio-ui';
import { StoryTeam } from './story-team';
import { useMotion } from './use-motion';

const ticker = [
  'Film direction',
  'Creative production',
  'Editing and motion graphics',
  'Fashion and brand campaigns',
  'Short films and stories',
];
const showcase = [
  { project: 2, layer: 3, summary: 'A brand film directed and edited by Vinayak Vyas.' },
  { project: 1, layer: 1, summary: 'A fashion film for Vibha Amit.' },
  { project: 0, layer: 4, summary: 'An experimental short told through colour, water and fire.' },
  { project: 3, layer: 2, summary: 'A film for Edrio’s 2022 summer campaign.' },
  { project: 5, layer: 5, summary: 'An artist-led music video directed by Vinayak Vyas.' },
];
const publicFilms = projects.flatMap((project, index) => project.href ? [index] : []);

export function Studio() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<PortfolioModal | null>(null);
  useMotion(root);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);

  const showProject = (index: number) => setModal({ kind: 'project', index });
  const showFilms = () =>
    setModal({ kind: 'collection', title: 'Films and campaigns', indexes: publicFilms });
  const showApproach = () => setModal({ kind: 'approach' });
  const showContact = () => setModal({ kind: 'contact' });

  return (
    <div ref={root} className="portfolio">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="loading-screen" aria-hidden="true">
        <span className="loading-ring">
          <Clapperboard size={29} />
        </span>
      </div>

      <header className="site-header">
        <div className="shell header-inner flex items-center justify-between">
          <Brand />
          <nav aria-label="Main navigation" className="desktop-nav">
            {navigation.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-action">
            <ActionLink href="#work">Explore the Work</ActionLink>
          </div>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        <nav
          aria-label="Mobile navigation"
          id="mobile-nav"
          className="mobile-nav"
          hidden={!menuOpen}
        >
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
              <ArrowUpRight size={18} />
            </a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section
          id="top"
          className="hero dark-surface"
          aria-labelledby="hero-title"
        >
          <HeroCameraStage />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <div className="hero-eyebrow">
                <Eyebrow>Vinayak Vyas · Filmmaker</Eyebrow>
              </div>
              <AnimatedTitle
                id="hero-title"
                text={'Stories in motion\nfor film, brands\nand digital work'}
                hero
              />
              <p className="hero-intro">
                Direction, creative production and editing for independent
                films, brand campaigns and digital stories.
              </p>
              <div className="hero-actions">
                <ActionLink href="#work">Explore the Portfolio</ActionLink>
                <a
                  className="trailer-link"
                  href={storyTrailer}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Watch STORY trailer"
                >
                  <Play size={13} aria-hidden="true" />
                  STORY Trailer
                </a>
              </div>
            </div>
            <HeroCameraPoster />
          </div>
        </section>

        <div className="marquee" aria-label={ticker.join(', ')}>
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {[...ticker, ...ticker].map((text, index) => (
                  <span key={`${text}-${index}`}>
                    {text}
                    <Asterisk size={25} strokeWidth={2.6} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="about" className="section about light-surface">
          <div className="shell about-grid">
            <div className="about-art">
              <figure className="image-frame about-main" data-image-reveal>
                <FilmImage
                  name="film-production"
                  alt="A cinema camera on a lit soundstage"
                  sizes="(max-width: 767px) 78vw, 575px"
                />
              </figure>
              <figure className="image-frame about-inset" data-image-reveal>
                <FilmImage
                  name="portrait"
                  alt="Portrait of Vinayak Vyas"
                  sizes="(max-width: 767px) 53vw, 390px"
                />
              </figure>
              <div className="about-seal" aria-hidden="true" data-rise>
                <span>Filmmaker</span>
                <Clapperboard strokeWidth={1.7} />
                <span>Creative director</span>
              </div>
            </div>
            <div className="about-copy">
              <SectionTitle
                label="About the filmmaker"
                title={'From animation to\nfilmmaking and motion'}
              />
              <p data-rise>
                Vinayak Vyas began in animation and moved into filmmaking in
                2017. His work spans short films, fashion and brand campaigns,
                editing, and motion graphics.
              </p>
              <div className="about-specialties" data-stagger>
                <div data-rise>
                  <Clapperboard size={40} strokeWidth={1.35} />
                  <div>
                    <h3>Film production</h3>
                    <p>Short films and campaigns from concept to set.</p>
                  </div>
                </div>
                <div data-rise>
                  <Film size={40} strokeWidth={1.35} />
                  <div>
                    <h3>Editing &amp; motion</h3>
                    <p>Rhythm, storytelling and motion graphics in post.</p>
                  </div>
                </div>
              </div>
              <div className="about-actions" data-rise>
                <ActionLink href="#process">Explore the Approach</ActionLink>
                <div className="author-chip">
                  <span className="avatar">
                    <FilmImage name="portrait" sizes="50px" />
                  </span>
                  <span>
                    <strong>Vinayak Vyas</strong>
                    <small>Filmmaker &amp; creative producer</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FeaturedCollections onOpenCollection={(title, indexes) => setModal({ kind: 'collection', title, indexes })} />

        <section id="process" className="section light-surface">
          <div className="shell">
            <div className="split-heading">
              <SectionTitle
                label="Why work together"
                title={'A filmmaker’s approach\nto visual storytelling'}
              />
              <div data-rise>
                <p>
                  From concept development and filming to the final edit,
                  Vinayak works across production and post to carry a film’s
                  creative direction through each stage.
                </p>
                <button
                  type="button"
                  className="text-link"
                  onClick={showApproach}
                >
                  See capabilities and process
                </button>
              </div>
            </div>
            <div className="approach-grid section-body" id="services">
              <div className="metrics" data-stagger>
                <Metric
                  icon={Video}
                  number={2017}
                  title="Filmmaking since"
                  text="Moved into filmmaking after starting in animation."
                />
                <Metric
                  icon={Clapperboard}
                  number={projects.length}
                  digits={2}
                  title="Selected projects"
                  text="Independent films, fashion projects and brand campaigns."
                />
              </div>
              <div className="approach-art" data-rise aria-hidden="true">
                <div className="approach-ring">
                  <FilmImage name="film-photo" sizes="450px" />
                </div>
                <FilmImage
                  name="cinema-reel"
                  sizes="(max-width: 767px) 75vw, 440px"
                />
              </div>
              <div className="metrics" data-stagger>
                <Metric
                  icon={Film}
                  number={spaces.length}
                  digits={2}
                  title="Creative disciplines"
                  text="Direction, creative direction, and editing and motion graphics."
                />
                <Metric
                  icon={Sparkles}
                  number={2019}
                  title="Film Bazaar catalogue"
                  text="STORY was listed in the short films Viewing Room catalogue."
                />
              </div>
            </div>
          </div>
        </section>

        <FilmSpotlight onProject={showProject} onExplore={showFilms} />

        <section id="events" className="section screenings light-surface">
          <div className="screenings-sketches" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="shell">
            <div className="split-heading">
              <SectionTitle
                label="Screenings & releases"
                title={'Explore screenings\nand film releases'}
              />
              <div data-rise>
                <p>
                  Watch published work and find the official Viewing Room entry
                  for STORY.
                </p>
                <ActionButton onClick={showFilms}>View All Films</ActionButton>
              </div>
            </div>
            <div className="three-grid section-body" data-stagger>
              {screenings.map((item) => (
                <a
                  className="release-card"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  key={item.title}
                  data-rise
                >
                  <div className="image-frame release-image image-hover">
                    <FilmImage name={item.image} />
                    <span className="round-action card-arrow">
                      <ArrowUpRight size={21} />
                    </span>
                  </div>
                  <div className="release-info">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <ul>
                      <li>
                        <CalendarDays size={21} aria-hidden="true" />
                        {item.date}
                      </li>
                      <li>
                        <MapPin size={21} aria-hidden="true" />
                        {item.venue}
                      </li>
                    </ul>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <StoryTeam />

        <section id="showcase" className="section showcase light-surface">
          <div className="shell">
            <SectionTitle
              label="Who we are"
              title="From concept to the final cut"
              center
            />
          </div>
          <div className="showcase-body section-body">
            <span className="showcase-word" aria-hidden="true">
              Vinayak Vyas
            </span>
            <span className="showcase-decoration" aria-hidden="true">
              <FilmImage name="cinema-camera" sizes="290px" />
            </span>
            <div id="showcase-projects" className="showcase-viewport" data-lenis-prevent-horizontal>
              <ul className="showcase-fan" aria-label="Film project gallery">
                {showcase.map(({ project, layer, summary }) => {
                  const { title, type, image } = projects[project];

                  return (
                    <li className={`showcase-slot fan-${layer}`} key={project}>
                      <button
                        type="button"
                        className="showcase-card"
                        aria-label={`Explore ${title}`}
                        onClick={() => showProject(project)}
                      >
                        <span className="showcase-print">
                          <span className="image-frame">
                            <FilmImage name={image} sizes="(max-width: 767px) 78vw, (max-width: 991px) 40vw, 30vw" />
                          </span>
                          <span className="showcase-caption" aria-hidden="true">
                            <span className="showcase-caption-copy">
                              <span className="showcase-details">
                                <span className="showcase-category">{type}</span>
                                <span>{summary}</span>
                              </span>
                              <span className="showcase-project-title">{title}</span>
                            </span>
                            <span className="showcase-arrow">
                              <ArrowUpRight size={19} />
                            </span>
                          </span>
                          <svg className="showcase-border" aria-hidden="true" focusable="false">
                            <rect x="1" y="1" pathLength="100" />
                          </svg>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="showcase-controls" role="group" aria-label="Gallery controls">
            <button
              type="button"
              className="round-action round-outline"
              data-showcase-step="previous"
              aria-label="Previous project"
              aria-controls="showcase-projects"
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="round-action round-outline"
              data-showcase-step="next"
              aria-label="Next project"
              aria-controls="showcase-projects"
            >
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="shell">
            <div className="section-note showcase-note" data-rise>
              <ContactMark />
              <span>
                Have a film in mind?{' '}
                <a href="#contact" className="text-link">
                  Discuss a project
                </a>
              </span>
            </div>
          </div>
        </section>

        <section id="press" className="section light-surface">
          <div className="shell">
            <SectionTitle
              label="Latest news"
              title={'Read the stories\nbehind the work'}
              center
            />
            <div className="three-grid section-body" data-stagger>
              {press.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="news-card image-frame image-hover"
                  data-rise
                >
                  <FilmImage name={item.image} />
                  <div className="news-caption">
                    <h3>{item.title}</h3>
                    <span>
                      {item.action}
                      <span className="round-action">
                        <MoveUpRight size={15} />
                      </span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <ProductionFAQ />
      </main>

      <ContactFooter onContact={showContact} />
      <PortfolioDialog current={modal} onChange={setModal} />
    </div>
  );
}

function Metric({
  icon: Icon,
  number,
  digits = 1,
  title,
  text,
}: {
  icon: typeof Film;
  number: number;
  digits?: number;
  title: string;
  text: string;
}) {
  return (
    <article className="metric" data-rise>
      <div className="metric-number">
        <Icon size={39} strokeWidth={1.4} />
        <span data-count={number} data-digits={digits}>
          {String(number).padStart(digits, '0')}
        </span>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function ContactMark() {
  return (
    <span className="contact-mark" aria-hidden="true">
      <span className="avatar">
        <FilmImage name="portrait" sizes="32px" />
      </span>
      <span className="round-action">
        <ArrowUpRight size={15} />
      </span>
    </span>
  );
}

function ContactFooter({ onContact }: { onContact: () => void }) {
  return (
    <footer className="site-footer dark-surface" id="contact">
      <div className="shell">
        <ContactSection />
        <div className="footer-columns">
          <div className="footer-brand">
            <Brand />
            <p>
              Direction, creative production and editing for films, campaigns
              and digital stories.
            </p>
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/vyas.vinayak89/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/vinayak-vyas-513a08142/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={storyTrailer}
                target="_blank"
                rel="noreferrer"
                aria-label="Films on Vimeo"
              >
                <Play size={17} />
              </a>
              <a
                href="https://www.youtube.com/channel/UCs2z7Sf5JHx3shtaqN5l8wg"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <Youtube size={19} />
              </a>
            </div>
          </div>
          <nav aria-label="Footer quick links">
            <h3>Quick links</h3>
            <ul>
              {navigation
                .filter(([label]) => label !== 'Films')
                .map(([label, href]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
            </ul>
          </nav>
          <nav aria-label="Footer portfolio links">
            <h3>Portfolio</h3>
            <ul>
              <li>
                <a href="#work">Collections</a>
              </li>
              <li>
                <a href="#events">Screenings &amp; releases</a>
              </li>
              <li>
                <a href="#credits">STORY credits</a>
              </li>
              <li>
                <a href="#showcase">Image showcase</a>
              </li>
              <li>
                <a href={pressIssue} target="_blank" rel="noreferrer">
                  Read the interview
                </a>
              </li>
            </ul>
          </nav>
          <div className="footer-contact">
            <h3>Get in touch</h3>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <button type="button" className="text-link" onClick={onContact}>
              Open inquiry form
            </button>
            <h3>More work</h3>
            <a href={portfolio} target="_blank" rel="noreferrer">
              Vinayak’s film archive
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="shell">
          <span>
            © {new Date().getFullYear()} Vinayak Vyas. All rights reserved.
          </span>
          <a
            className="round-action round-outline"
            href="#top"
            aria-label="Back to top"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
