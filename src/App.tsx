import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import CompetencyExplorer from "./CompetencyExplorer";
import { credentials, digitalCredentials, experience, projects } from "./data";

const SystemScene = lazy(() => import("./SystemScene"));

const navigation = [
  { href: "#projects", label: "Projects" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#background", label: "Background" },
];

type Layer = "security" | "runtime" | "intelligence";

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.warn("The 3D scene could not start; showing the accessible static diagram instead.", error);
  }

  render() {
    return this.state.failed ? <SceneFallback /> : this.props.children;
  }
}

function SceneFallback() {
  return (
    <div className="scene-fallback" aria-hidden="true">
      <div className="fallback-core">SYSTEMS</div>
      <span className="fallback-node fallback-node-security">SECURITY</span>
      <span className="fallback-node fallback-node-runtime">RUNTIME</span>
      <span className="fallback-node fallback-node-ai">AI</span>
      <i className="fallback-orbit fallback-orbit-one" />
      <i className="fallback-orbit fallback-orbit-two" />
    </div>
  );
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M2.5 8h10m-4-4 4 4-4 4" />
    </svg>
  );
}

function App() {
  const [activeLayer, setActiveLayer] = useState<Layer>("runtime");
  const [motionPaused, setMotionPaused] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [sceneReady, setSceneReady] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const sceneStageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    preference.addEventListener?.("change", updatePreference);
    return () => preference.removeEventListener?.("change", updatePreference);
  }, []);

  useEffect(() => {
    const stage = sceneStageRef.current;
    if (!stage) return;
    if (!("IntersectionObserver" in window)) {
      setSceneReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSceneReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "180px" },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useLayoutEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        ".hero-copy > *, .hero-visual",
        { autoAlpha: 0, y: 22, filter: "blur(7px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.07,
          delay: 0.08,
        },
      );
    }, heroRef);
    return () => context.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-nav a"));
    const sections = links
      .map((link) => document.querySelector<HTMLElement>(link.hash))
      .filter((section): section is HTMLElement => section !== null);
    if (!("IntersectionObserver" in window)) {
      return () => window.removeEventListener("scroll", updateHeader);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!current) return;
        links.forEach((link) => {
          if (link.hash === `#${current.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-18% 0px -64% 0px", threshold: [0, 0.2, 0.45, 0.7] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", updateHeader);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("dp-theme", next);
    } catch (error) {
      console.warn("Theme preference could not be saved in this browser.", error);
    }
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">
              DP
            </span>
            <span className="brand-name">Dustin Perry</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span className="menu-toggle-icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
          <nav
            className={`site-nav${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Primary navigation"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              aria-pressed={theme === "dark"}
            >
              <span className="theme-icon" aria-hidden="true">
                {theme === "dark" ? "☼" : "◐"}
              </span>
            </button>
            <a className="header-resume" href="Dustin_Perry_Resume.pdf" download>
              Résumé <ArrowIcon diagonal />
            </a>
            <button className="header-resume print-control" type="button" onClick={() => window.print()}>
              Print
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" ref={heroRef} aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-location">
                <span className="location-dot" />
                Indianapolis, Indiana <span className="hero-divider">/</span> Software &amp; security
              </p>
              <h1 id="hero-title">
                Software with
                <br />
                a <span>security</span>
                <br />
                mindset.
              </h1>
              <p className="hero-lede">
                I’m Dustin Perry. I build across application security, full-stack software, and
                AI-enabled systems—with a project manager’s focus on the people and decisions behind
                the work.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore selected work <ArrowIcon />
                </a>
                <a className="button button-text" href="mailto:dperry713@gmail.com">
                  Get in touch <ArrowIcon diagonal />
                </a>
              </div>
              <div className="hero-proof" role="group" aria-label="Professional focus areas">
                <span>Cybersecurity</span>
                <i />
                <span>Software engineering</span>
                <i />
                <span>Project delivery</span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="scene-heading">
                <span>Systems in motion</span>
                <span className="scene-status">
                  <i /> INTERACTIVE MODEL
                </span>
              </div>
              <div className="scene-stage" ref={sceneStageRef}>
                <SceneErrorBoundary>
                  {sceneReady ? (
                    <Suspense fallback={<SceneFallback />}>
                      <SystemScene
                        activeLayer={activeLayer}
                        reducedMotion={reducedMotion || motionPaused}
                      />
                    </Suspense>
                  ) : (
                    <SceneFallback />
                  )}
                </SceneErrorBoundary>
                <div className="scene-coordinate coordinate-top" aria-hidden="true">
                  39°46′ N
                </div>
                <div className="scene-coordinate coordinate-bottom" aria-hidden="true">
                  086°09′ W
                </div>
              </div>
              <div className="scene-controls" role="group" aria-label="Choose a system layer">
                {(
                  [
                    ["security", "Security"],
                    ["runtime", "Runtime"],
                    ["intelligence", "AI systems"],
                  ] as const
                ).map(([layer, label]) => (
                  <button
                    className={`scene-control control-${layer}`}
                    type="button"
                    key={layer}
                    aria-pressed={activeLayer === layer}
                    onClick={() => setActiveLayer(layer)}
                  >
                    <i aria-hidden="true" />
                    {label}
                  </button>
                ))}
                {reducedMotion ? (
                  <span className="scene-motion-status">Motion reduced</span>
                ) : (
                  <button
                    className="scene-motion-toggle"
                    type="button"
                    aria-pressed={motionPaused}
                    onClick={() => setMotionPaused((paused) => !paused)}
                  >
                    {motionPaused ? "Resume motion" : "Pause motion"}
                  </button>
                )}
              </div>
              <p className="scene-caption">
                Select a layer to explore the system. The model is illustrative; project details below
                are grounded in the work.
              </p>
            </div>
          </div>
          <a className="scroll-cue" href="#projects">
            <span>Scroll to explore</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <section className="section work-section" id="projects" aria-labelledby="projects-title">
          <div className="content">
            <div className="section-heading">
              <p className="section-overline">Proof in the work</p>
              <h2 id="projects-title">
                Engineering,
                <br />
                <span>made tangible.</span>
              </h2>
              <p className="section-lede">
                A selection of systems and experiences exploring AI runtime safety, memory,
                enterprise APIs, and interactive 3D.
              </p>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-row" key={project.number}>
                  <div className="project-index">
                    <span>{project.number}</span>
                    <i />
                  </div>
                  <div className="project-main">
                    <p className="project-domain">{project.domain}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="architecture">
                      <p className="mono-label">Architecture / flow</p>
                      <ol>
                        {project.architecture.map((step, index) => (
                          <li key={step}>
                            <span>{step}</span>
                            {index < project.architecture.length - 1 && <i aria-hidden="true">→</i>}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <ul className="project-stack" aria-label="Technology stack">
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label} <ArrowIcon diagonal />
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className={`project-mark project-mark-${project.number}`} aria-hidden="true">
                    <span>{project.number}</span>
                    <i />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section capabilities-section"
          id="capabilities"
          aria-labelledby="capabilities-title"
        >
          <div className="content">
            <div className="section-heading section-heading-inline">
              <div>
                <p className="section-overline">A connected toolkit</p>
                <h2 id="capabilities-title">What I work across.</h2>
              </div>
              <p className="section-lede">
                The work sits between disciplines: secure by design, engineered for delivery, and
                clear about tradeoffs.
              </p>
            </div>
            <CompetencyExplorer />
          </div>
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <div className="content">
            <div className="section-heading section-heading-inline">
              <div>
                <p className="section-overline">Experience</p>
                <h2 id="experience-title">Built through doing.</h2>
              </div>
              <p className="section-lede">
                Technical practice, project ownership, and an understanding of what it takes to bring
                work across the finish line.
              </p>
            </div>
            <ol className="timeline">
              {experience.map((item) => (
                <li className="timeline-item" key={`${item.organization}-${item.startDate}`}>
                  <div className="timeline-date">
                    <time dateTime={item.startDate}>{item.start}</time>
                    <span>—</span>
                    {item.endDate ? (
                      <time dateTime={item.endDate}>{item.end}</time>
                    ) : (
                      <span>{item.end}</span>
                    )}
                    <p>{item.location}</p>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-title">
                      <h3>{item.role}</h3>
                      <span>{item.organization}</span>
                    </div>
                    <ul>
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section background-section" id="background" aria-labelledby="background-title">
          <div className="content">
            <div className="section-heading section-heading-inline">
              <div>
                <p className="section-overline">Education & credentials</p>
                <h2 id="background-title">Learning, in practice.</h2>
              </div>
              <p className="section-lede">
                Formal study in cybersecurity, hands-on software engineering training, and
                independently verifiable credentials.
              </p>
            </div>
            <div className="credential-grid">
              {credentials.map((credential, index) => (
                <article className="credential-row" key={`${credential.institution}-${index}`}>
                  <span className="credential-index">0{index + 1}</span>
                  <div>
                    <h3>{credential.name}</h3>
                    <p>{credential.institution}</p>
                  </div>
                  <span className="credential-detail">{credential.detail}</span>
                </article>
              ))}
            </div>
            <div className="digital-credentials">
              <p className="mono-label">Digital credentials · verify with issuer</p>
              <div className="badge-grid">
                {digitalCredentials.map((credential, index) => (
                  <article className="badge-item" key={credential.url}>
                    <span className="badge-provider">0{index + 1} / {credential.provider}</span>
                    <h3>{credential.title}</h3>
                    <p>{credential.description}</p>
                    {credential.image ? (
                      <a
                        className="badge-image-link"
                        href={credential.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img src={credential.image} alt={`${credential.provider} ${credential.title}`} loading="lazy" />
                        <span>Open credential <ArrowIcon diagonal /></span>
                      </a>
                    ) : (
                      <>
                        <a
                          href={credential.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify with ${credential.provider}, credential ${index + 1}`}
                        >
                          Verify with {credential.provider} <ArrowIcon diagonal />
                        </a>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" aria-labelledby="contact-title">
          <div className="content contact-inner">
            <div>
              <p className="section-overline">The next system starts with a conversation</p>
              <h2 id="contact-title">Let’s build with care.</h2>
            </div>
            <a className="button button-primary" href="mailto:dperry713@gmail.com">
              dperry713@gmail.com <ArrowIcon diagonal />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content footer-inner">
          <a className="footer-brand" href="#top">Dustin Perry <span>·</span> Indianapolis, IN</a>
          <div className="footer-links">
            <a href="tel:+14633028429">463-302-8429</a>
            <a href="https://github.com/dperry713" target="_blank" rel="noopener noreferrer">
              GitHub <ArrowIcon diagonal />
            </a>
            <a href="https://www.linkedin.com/in/dustin-perry" target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowIcon diagonal />
            </a>
            <a href="Dustin_Perry_Resume.pdf" download>
              Résumé PDF <ArrowIcon diagonal />
            </a>
          </div>
          <p>Résumé content current as of November 2026.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
