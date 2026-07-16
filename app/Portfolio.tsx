"use client";

import { useEffect, useRef, useState } from "react";
import EngineAssembly3D from "./EngineAssembly3D";

type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  document?: boolean;
};

const achievementImages: GalleryImage[] = [
  {
    src: "images/diploma-first-rank-certificate.jpg",
    alt: "Certificate for first rank in Diploma in Mechanical Engineering",
    caption: "1st Rank · Diploma in Mechanical Engineering · 2023–24",
    document: true,
  },
  {
    src: "images/ipta-certificate.jpg",
    alt: "College certificate of appreciation for IPTA first position",
    caption: "IPTA National Level · 1st Position · 2025",
    document: true,
  },
  {
    src: "images/presentation-certificate.jpg",
    alt: "Certificate for third prize in standard presentation competition",
    caption: "Standard Presentation Competition · 3rd Prize · 2025",
    document: true,
  },
  {
    src: "images/go-kart-certificate.jpg",
    alt: "Formula Kart Design Challenge participation certificate",
    caption: "Formula Kart Design Challenge · Season 9 · 2025",
    document: true,
  },
];

const workImages: GalleryImage[] = [
  {
    src: "images/go-kart-hero.jpg",
    alt: "Maverick Racing go-kart at the Formula Kart Design Challenge",
    caption: "Maverick Racing · FKDC Season 9",
  },
  {
    src: "images/go-kart-racing.jpg",
    alt: "Maverick Racing go-kart being driven on track",
    caption: "Track validation · Kari Motor Speedway",
  },
  {
    src: "images/go-kart-track.jpg",
    alt: "Go-kart on the race circuit",
    caption: "Competition day · Coimbatore",
  },
];

function EngineCore() {
  return (
    <div className="engine-stage" aria-label="Scroll-driven exploded mechanical engine core assembly">
      <div className="assembly-aura" />
      <EngineAssembly3D />
      <div className="assembly-axis" aria-hidden="true"><i /><i /><i /></div>
      <div className="assembly-scan" aria-hidden="true" />
      <div className="engine-label label-a"><span>01</span> Torque axis</div>
      <div className="engine-label label-b"><span>02</span> Titanium rotor</div>
      <div className="engine-label label-c"><span>03</span> Bearing stack</div>
    </div>
  );
}

export default function Home() {
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      const hero = heroRef.current;
      const heroDistance = hero ? Math.max(hero.offsetHeight - window.innerHeight, 1) : window.innerHeight;
      const heroProgress = hero ? Math.min(Math.max((window.scrollY - hero.offsetTop) / heroDistance, 0), 1) : 0;
      const root = document.documentElement.style;
      document.documentElement.style.setProperty("--scroll-progress", String(progress));
      root.setProperty("--hero-scroll", String(heroProgress));
      root.setProperty("--hero-copy-y", `${heroProgress * -28}px`);
      root.setProperty("--portrait-x", `${heroProgress * 26}px`);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveImage(null);
        setMenuOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const handlePointer = (event: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const bounds = heroRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroRef.current.style.setProperty("--pointer-x", `${x * 18}deg`);
    heroRef.current.style.setProperty("--pointer-y", `${y * -12}deg`);
  };

  const openImage = (image: GalleryImage) => setActiveImage(image);

  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Krunal More — home">
          <span className="brand-mark">KM</span>
          <span className="brand-copy">Krunal More<small>Mechanical / Leadership</small></span>
        </a>
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#leadership" onClick={() => setMenuOpen(false)}>Leadership</a>
          <a href="#achievements" onClick={() => setMenuOpen(false)}>Archive</a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Connect <span>↗</span></a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span /><span />
        </button>
      </header>

      <section id="top" className="hero" ref={heroRef} onPointerMove={handlePointer}>
        <div className="hero-sticky">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> Mechanical Engineering · Palghar, India</div>
            <h1 className="hero-name-title">
              Krunal<br />
              <span>More.</span>
            </h1>
            <h2 className="hero-manifesto">I build machines. <span>I lead people.</span></h2>
            <p className="hero-intro">Mechanical engineering student, prototype maker, competition builder and Student Council President turning ambitious ideas into working systems.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">Enter the workshop <span>↓</span></a>
              <a className="text-link" href="#achievements">View credentials <span>↗</span></a>
            </div>
          </div>

          <EngineCore />

          <div className="orbit-card orbit-card-rank">
            <span>Academic signal</span><strong>01</strong><small>Diploma rank · 2023–24</small>
          </div>
          <div className="orbit-card orbit-card-role">
            <span>Current role</span><strong>President</strong><small>Student Council · 2025–26</small>
          </div>
          <div className="hero-portrait">
            <img src="images/krunal-more-cutout-v2.png" alt="Krunal More in a black suit" fetchPriority="high" />
            <span className="portrait-tag">KRUNAL MAHESH MORE / 001</span>
          </div>
          <div className="hero-index"><span>SCROLL TO EXPLODE ASSEMBLY</span><i /></div>
        </div>
      </section>

      <section className="signal-strip" aria-label="Portfolio highlights">
        <div><span>01</span> Diploma first rank</div>
        <div><span>02</span> National go-kart competition</div>
        <div><span>03</span> IPTA first position</div>
        <div><span>04</span> M.A.X AI assistant</div>
      </section>

      <section id="work" className="section work-section">
        <div className="section-heading">
          <p className="section-kicker">01 / Selected engineering</p>
          <h2>Built under<br /><span>real pressure.</span></h2>
          <p className="section-summary">From a race-ready kart to a high-voltage plasma demonstrator, every project turns theory into something you can test, tune and improve.</p>
        </div>

        <article className="case-study kart-case">
          <div className="case-meta"><span>01</span><span>Automotive engineering</span><span>2025</span></div>
          <div className="case-title-row">
            <h3>Maverick<br />Racing</h3>
            <p>A student-built go-kart taken from workshop decisions to the Formula Kart Design Challenge at Kari Motor Speedway, Coimbatore.</p>
          </div>
          <div className="kart-gallery">
            {workImages.map((image, index) => (
              <button key={image.src} className={`image-button kart-image kart-image-${index + 1}`} onClick={() => openImage(image)} aria-label={`Open ${image.caption}`}>
                <img src={image.src} alt={image.alt} loading={index === 0 ? "eager" : "lazy"} />
                <span>{image.caption}<i>↗</i></span>
              </button>
            ))}
          </div>
          <div className="case-tags"><span>Chassis</span><span>Track testing</span><span>Team engineering</span><span>Competition build</span></div>
        </article>

        <div className="project-duo">
          <article className="project-card plasma-card">
            <div className="project-number">02 / Prototype</div>
            <button className="image-button project-visual" onClick={() => openImage({ src: "images/ionic-plasma-thruster.jpg", alt: "Electric ionic plasma thruster prototype", caption: "Electric ionic plasma thruster prototype" })} aria-label="Open plasma thruster image">
              <img src="images/ionic-plasma-thruster.jpg" alt="Electric ionic plasma thruster prototype" loading="lazy" />
              <span className="visual-corner">HIGH VOLTAGE / TEST UNIT</span>
            </button>
            <div className="project-copy"><h3>Ionic Plasma<br />Thruster</h3><p>A compact electric propulsion demonstrator exploring ionised airflow, field geometry and hands-on experimental iteration.</p></div>
          </article>

          <article className="project-card max-card">
            <div className="project-number">03 / Intelligent systems</div>
            <div className="max-gallery" aria-label="M.A.X AI assistant application screenshots">
              <button className="image-button max-gallery-primary" onClick={() => openImage({ src: "images/max-dashboard.png", alt: "M.A.X AI assistant main dashboard", caption: "M.A.X · Main assistant dashboard" })} aria-label="Open M.A.X main dashboard">
                <img src="images/max-dashboard.png" alt="M.A.X AI assistant main dashboard with voice input, system metrics and communication logs" loading="lazy" />
                <span>M.A.X / CORE DASHBOARD <i>↗</i></span>
              </button>
              <div className="max-gallery-rail">
                <button className="image-button" onClick={() => openImage({ src: "images/max-quick-settings.png", alt: "M.A.X quick settings panel", caption: "M.A.X · Quick settings" })} aria-label="Open M.A.X quick settings screenshot">
                  <img src="images/max-quick-settings.png" alt="M.A.X quick settings panel" loading="lazy" />
                  <span>Quick settings <i>↗</i></span>
                </button>
                <button className="image-button" onClick={() => openImage({ src: "images/max-dev-panel.png", alt: "M.A.X developer panel", caption: "M.A.X · Developer panel" })} aria-label="Open M.A.X developer panel screenshot">
                  <img src="images/max-dev-panel.png" alt="M.A.X developer panel showing audio detection and system information" loading="lazy" />
                  <span>Dev panel <i>↗</i></span>
                </button>
              </div>
            </div>
            <div className="project-copy"><h3>M.A.X AI<br />Assistant</h3><p>A working desktop AI assistant interface with voice input, live system telemetry, secure controls, configurable listening behaviour and a dedicated developer panel.</p></div>
          </article>
        </div>
      </section>

      <section id="leadership" className="section leadership-section">
        <div className="leadership-copy">
          <p className="section-kicker">02 / Leadership</p>
          <h2>Engineering the<br /><span>team around the idea.</span></h2>
          <p>Krunal leads across council, competition and cultural teams — building structure, creating momentum and taking responsibility when the stakes become real.</p>
          <div className="role-stat"><strong>2025–26</strong><span>Student Council President<br />SJCEM</span></div>
        </div>
        <button className="image-button president-card" onClick={() => openImage({ src: "images/president-post.jpg", alt: "Student Council President announcement for Krunal More", caption: "Student Council President · 2025–26", document: true })} aria-label="Open president announcement">
          <img src="images/president-post.jpg" alt="Student Council President announcement for Krunal More" loading="lazy" />
          <span>Student Council / President <i>↗</i></span>
        </button>
        <div className="leadership-stack">
          <button className="image-button mini-card" onClick={() => openImage({ src: "images/megalio-event-head.jpg", alt: "Megaleio 2026 Idea to Impact Head Coordinator card", caption: "Megaleio 2026 · Idea to Impact Head Coordinator", document: true })} aria-label="Open Megaleio head coordinator card">
            <img src="images/megalio-event-head.jpg" alt="Megaleio 2026 Idea to Impact Head Coordinator card" loading="lazy" />
            <span>Head Coordinator · 2026</span>
          </button>
          <button className="image-button mini-card" onClick={() => openImage({ src: "images/megalio-decor-team.jpg", alt: "Megaleio 2025 decor team card", caption: "Megaleio 2025 · Decor Team", document: true })} aria-label="Open Megaleio decor team card">
            <img src="images/megalio-decor-team.jpg" alt="Megaleio 2025 decor team card" loading="lazy" />
            <span>Decor Team · 2025</span>
          </button>
        </div>
      </section>

      <section className="ipta-section">
        <div className="ipta-image-wrap">
          <button className="image-button" onClick={() => openImage({ src: "images/ipta-team.jpg", alt: "IPTA competition team group photograph", caption: "52nd Inter-Collegiate Drama Competition · National Level" })} aria-label="Open IPTA team photo">
            <img src="images/ipta-team.jpg" alt="IPTA competition team group photograph" loading="lazy" />
          </button>
          <span className="ipta-stamp">1ST<br />PLACE</span>
        </div>
        <div className="ipta-copy"><p className="section-kicker">Culture / Collaboration</p><h3>IPTA National<br />Champions</h3><p>1st position at the 52nd Inter-Collegiate Drama Competition in 2025 — a national-level result built through a complete team performance.</p><button className="text-button" onClick={() => openImage({ src: "images/ipta-awards.jpg", alt: "IPTA competition awards", caption: "IPTA competition awards" })}>View the awards <span>↗</span></button></div>
      </section>

      <section id="achievements" className="section archive-section">
        <div className="archive-header">
          <div><p className="section-kicker">03 / Evidence archive</p><h2>Earned.<br /><span>Documented.</span></h2></div>
          <p>Every credential is presented uncropped and opens at full size for clear reading.</p>
        </div>
        <div className="trophy-feature">
          <button className="image-button trophy-image" onClick={() => openImage({ src: "images/diploma-trophy.jpg", alt: "First rank diploma trophy held against the sunset", caption: "1st Rank · Third Year Diploma in Mechanical Engineering" })} aria-label="Open first rank trophy image">
            <img src="images/diploma-trophy.jpg" alt="First rank diploma trophy held against the sunset" loading="lazy" />
          </button>
          <div className="trophy-copy"><span>Signature achievement</span><strong>#01</strong><h3>First Rank.<br />Mechanical Engineering.</h3><p>Recognised by St. John Technical and Educational Campus for securing first rank in the Diploma in Mechanical Engineering examination, academic year 2023–24.</p></div>
        </div>
        <div className="certificate-grid">
          {achievementImages.map((image, index) => (
            <button key={image.src} className="certificate-card" onClick={() => openImage(image)} aria-label={`Open ${image.caption}`}>
              <div className="certificate-image"><img src={image.src} alt={image.alt} loading="lazy" /></div>
              <div className="certificate-info"><span>0{index + 1}</span><p>{image.caption}</p><i>↗</i></div>
            </button>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-orbit" aria-hidden="true"><span /><i /></div>
        <p className="section-kicker">04 / Next build</p>
        <h2>Make the idea<br /><span>move.</span></h2>
        <p className="contact-copy">Open to ambitious mechanical projects, intelligent prototypes, competition teams and leadership collaborations.</p>
        <div className="contact-actions">
          <a className="primary-button" href="mailto:krunalmore13jan@gmail.com">Email Krunal <span>↗</span></a>
          <a className="text-link" href="https://www.instagram.com/krunal_m_more13" target="_blank" rel="noreferrer">Instagram / @krunal_m_more13 <span>↗</span></a>
        </div>
        <a className="contact-email" href="mailto:krunalmore13jan@gmail.com">krunalmore13jan@gmail.com</a>
      </section>

      <footer><div className="brand-mark">KM</div><p>Krunal Mahesh More<br /><span>Mechanical Engineering Student · Student Leader</span></p><p className="footer-right">Designed around motion<br /><span>Palghar · India · 2026</span></p></footer>

      {activeImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={activeImage.caption} onClick={() => setActiveImage(null)}>
          <button className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close image">Close <span>×</span></button>
          <div className={`lightbox-frame ${activeImage.document ? "document-frame" : ""}`} onClick={(event) => event.stopPropagation()}>
            <img src={activeImage.src} alt={activeImage.alt} />
            <p>{activeImage.caption}</p>
          </div>
        </div>
      )}
    </main>
  );
}
