'use client';

import {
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
  Send,
  Sparkles,
  Video,
  X,
  Youtube,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  contactEmail,
  credits,
  navigation,
  portfolio,
  press,
  pressIssue,
  projects,
  screenings,
  spaces,
  storyTrailer,
} from './content';
import { HeroCameraPoster, HeroCameraStage } from './hero-camera';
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
import { QuoteCarousel } from './quote-carousel';
import { useMotion } from './use-motion';

const ticker = [
  'Film direction',
  'Creative production',
  'Editing and motion graphics',
  'Fashion and brand campaigns',
  'Short films and stories',
];
const showcase = [1, 3, 2, 0, 5];
const spotlight = [0, 1, 4];
const allProjects = projects.map((_, index) => index);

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
  const showWork = () =>
    setModal({
      kind: 'collection',
      title: 'All films and campaigns',
      indexes: allProjects,
    });
  const showApproach = () => setModal({ kind: 'approach' });
  const showContact = () => setModal({ kind: 'contact' });

  function beginInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email') ?? '');
    setModal({ kind: 'contact', email });
  }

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

        <section id="work" className="section dark-surface">
          <div className="shell">
            <SectionTitle
              label="Featured collections"
              title={'Explore selected work in\nfilm, campaigns and motion'}
              center
            />
            <div className="three-grid section-body" data-stagger>
              {spaces.map((item) => (
                <button
                  type="button"
                  key={item.title}
                  className="collection-card image-frame image-hover"
                  onClick={() =>
                    setModal({
                      kind: 'collection',
                      title: item.title,
                      indexes: item.projects,
                    })
                  }
                  data-rise
                >
                  <FilmImage name={item.image} alt={item.alt} />
                  <span className="card-arrow round-action">
                    <ArrowUpRight size={21} />
                  </span>
                  <span className="collection-caption">
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="section-note" data-rise>
              <ContactMark />
              <span>
                Discover the films and campaigns in the portfolio.{' '}
                <button type="button" className="text-link" onClick={showWork}>
                  View all projects
                </button>
              </span>
            </div>
          </div>
        </section>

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

        <section id="films" className="section dark-surface">
          <div className="shell">
            <SectionTitle
              label="Film spotlight"
              title={'Featured films and\ncreative projects'}
              center
            />
            <div className="three-grid section-body" data-stagger>
              {spotlight.map((index, card) => {
                const item = projects[index];
                const Icon = [Clapperboard, Sparkles, Film][card];
                return (
                  <button
                    className="spotlight-card"
                    type="button"
                    key={item.title}
                    onClick={() => showProject(index)}
                    data-rise
                    aria-label={`View ${item.title}`}
                  >
                    <span className="spotlight-copy">
                      <Icon size={47} strokeWidth={1.25} />
                      <strong>{item.title}</strong>
                      <span>{item.type}</span>
                    </span>
                    <span className="image-frame spotlight-picture image-hover">
                      <FilmImage name={item.image} alt={item.alt} />
                      <span className="round-action card-arrow">
                        <ArrowUpRight size={20} />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="events" className="section light-surface">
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
                <ActionButton onClick={showWork}>View All Films</ActionButton>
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

        <section id="credits" className="section dark-surface">
          <div className="shell">
            <SectionTitle
              label="The STORY team"
              title={'Meet the collaborators\nbehind STORY'}
              center
            />
            <div className="four-grid section-body" data-stagger>
              {credits.map((credit) => (
                <a
                  className="credit-card"
                  href={storyTrailer}
                  target="_blank"
                  rel="noreferrer"
                  key={credit.name}
                  data-rise
                >
                  <div className="image-frame credit-image image-hover">
                    <FilmImage
                      name={credit.image}
                      alt={credit.alt}
                      sizes="(max-width: 767px) 100vw, 295px"
                    />
                    <span className="round-action card-arrow credit-arrow">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                  <h3>{credit.name}</h3>
                  <p>{credit.role}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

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
            <div className="showcase-fan">
              {showcase.map((index, position) => (
                <button
                  key={index}
                  type="button"
                  className={`showcase-card fan-${position + 1}`}
                  aria-label={`Explore ${projects[index].title}`}
                  onClick={() => showProject(index)}
                >
                  <span className="image-frame">
                    <FilmImage
                      name={projects[index].image}
                      alt={projects[index].alt}
                      sizes="(max-width: 767px) 40vw, 250px"
                    />
                  </span>
                </button>
              ))}
            </div>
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

        <section id="quotes" className="section dark-surface">
          <div className="shell">
            <SectionTitle
              label="In their words"
              title={'From the press and\nin their own words'}
              center
            />
            <div className="section-body">
              <QuoteCarousel />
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
      </main>

      <ContactFooter onSubmit={beginInquiry} onContact={showContact} />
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

function ContactFooter({
  onSubmit,
  onContact,
}: {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onContact: () => void;
}) {
  return (
    <footer className="site-footer dark-surface" id="contact">
      <div className="shell">
        <section className="contact-cta" aria-labelledby="contact-heading">
          <AnimatedTitle id="contact-heading" text={'Have a story\nin mind?'} />
          <div className="contact-form" data-rise>
            <label htmlFor="cta-email">Discuss a project</label>
            <form onSubmit={onSubmit}>
              <input
                id="cta-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Your email address"
                required
              />
              <button
                type="submit"
                className="round-action"
                aria-label="Open project inquiry"
              >
                <Send size={23} />
              </button>
            </form>
          </div>
        </section>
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
