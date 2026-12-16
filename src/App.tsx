import { useEffect, useRef, useState } from "react";

const navItems = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const skills: [string, string[]][] = [
  [
    "Frontend",
    [
      "JavaScript",
      "TypeScript",
      "React",
      "React Hooks",
      "Redux",
      "Tailwind",
      "Styled Components",
      "Sass",
      "CSS3",
      "HTML5",
      "SPA patterns",
      "Micro-frontends",
      "OWASP guidelines",
    ],
  ],
  ["Accessibility", ["WCAG compliance", "Accessible applications", "Screen reader support", "JAWS", "NVDA", "Dragon"]],
  ["Backend & APIs", ["Node.js", "NestJS", "Java", "Spring", "Gradle", "REST APIs", "WebSockets", "OpenAPI", "Swagger", "Postman", "PostgreSQL"]],
  ["Testing", ["Jest", "React Testing Library", "Playwright", "Unit testing", "Integration testing", "End-to-end testing", "Playwright MCP", "Chrome DevTools MCP"]],
  ["Maps & spatial interfaces", ["Google Maps API", "Leaflet", "GTFS"]],
  ["Infrastructure & delivery", ["Docker", "Kubernetes", "GitHub Actions", "CI/CD automation"]],
  ["Collaboration & design", ["Git", "GitHub", "Agile", "Scrum", "Jira", "C4", "UML", "BPMN", "Figma", "Cross-functional teamwork"]],
  ["Languages", ["English (C1)", "Polish (native)"]],
];

const impactStories = [
  {
    title: "React design system",
    context: "A shared component library used across React frontends.",
    contribution: "Developed and maintained library components, implemented Figma designs, and discussed UI/UX with the design team.",
  },
  {
    title: "Accessibility (WCAG, JAWS, NVDA)",
    context: "User stories spanning multiple repositories, with WCAG and assistive technology requirements.",
    contribution: "Implemented accessibility requirements in React and supported assistive technologies including JAWS, NVDA, and Dragon.",
  },
  {
    title: "Test automation & maps",
    context: "React features using Google Maps API and Leaflet, alongside unit and integration test suites.",
    contribution: "Built a custom library for testing Google Maps API integrations and automated tests with Playwright MCP and Chrome DevTools MCP.",
  },
];

const projectDetails = [
  ["Project scope", "djhubi.pl was one of several freelance web projects I worked on between 2020 and 2022."],
  ["My role", "I handled the website design, built a custom CMS, and worked on search engine optimization."],
  ["Tech stack", "PHP and MySQL for the original full-stack application; React, Gatsby, and GraphQL for the later migration."],
  ["Technical evolution", "I built the first version in PHP and MySQL, then migrated the application to React, Gatsby, and GraphQL."],
];

const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20">
    <path d="M5 15 15 5M7 5h8v8" />
  </svg>
);

const ThemeIcon = ({ dark }: { dark: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    {dark ? (
      <path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42M7.06 16.94l-1.42 1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
    ) : (
      <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8a8.5 8.5 0 1 0 11.3 11.3Z" />
    )}
  </svg>
);

function SectionHeading({
  id,
  number,
  eyebrow,
  children,
}: {
  id: string;
  number: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-heading reveal">
      <div className="section-kicker" aria-hidden="true">
        <span>{number}</span>
        {eyebrow}
      </div>
      <h2 id={id}>
        <span className="sr-only">{eyebrow}: </span>
        {children}
      </h2>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    return stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [progress, setProgress] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    navRef.current?.querySelector("a")?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("krzysztof.j.welc@gmail.com");
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 2200);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div
        className="progress"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />

      <header className="site-header">
        <a
          className="monogram"
          href="#top"
          aria-label="KW, Krzysztof Welc, home"
          onClick={() => setMenuOpen(false)}
        >
          KW<span>.</span>
        </a>
        <div className="header-actions">
          <nav
            ref={navRef}
            className={menuOpen ? "nav open" : "nav"}
            id="mobile-navigation"
            aria-label="Primary navigation"
          >
            {navItems.map(([label, href], index) => (
              <a
                href={href}
                key={href}
                onClick={() => setMenuOpen(false)}
                style={{ "--i": index } as React.CSSProperties}
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            className="theme-toggle"
            onClick={() => setDark((value) => !value)}
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          >
            <ThemeIcon dark={dark} />
          </button>
          <button
            ref={menuButtonRef}
            className={menuOpen ? "menu-button open" : "menu-button"}
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label="Navigation menu"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-meta reveal visible">
            <span className="status-dot" />
            Krzysztof Welc · Full-Stack Software Engineer · Kraków, Poland
          </div>
          <h1 id="hero-title" className="reveal visible">
            I build interfaces that work for <em>everyone.</em>
          </h1>
          <p className="hero-position reveal visible">
            Full-stack software engineer with 6+ years of experience, focused on React design
            systems, accessible interfaces, and backend integrations.
          </p>
          <div className="hero-bottom reveal visible">
            <p>
              At Pega Systems, I build React components and connect micro-frontends to Java
              services and REST APIs. I also work with TypeScript and Node.js.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">
                View work <ArrowIcon />
              </a>
              <a className="button" href="#experience">
                Experience
              </a>
              <a
                className="text-link"
                href="https://linkedin.com/in/krzysztof-welc-51744a200"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="hero-line" aria-hidden="true">
            <span>01</span>
            <span>Scroll to explore</span>
          </div>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-heading">
          <SectionHeading id="work-heading" number="01" eyebrow="Selected work">
            A closer look at <br />
            the work.
          </SectionHeading>
          <article className="featured-project reveal">
            <div className="project-visual" aria-hidden="true">
              <div className="browser-frame">
                <div className="browser-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="project-art">
                  <span>
                    djhubi.pl
                  </span>
                  <div className="art-grid" />
                </div>
              </div>
            </div>
            <div className="project-intro">
              <span className="project-label">Freelance project · 2020–2022</span>
              <h3 className="mt-4 text-4xl font-semibold tracking-tight">djhubi.pl</h3>
              <p>A full-stack website with a custom CMS, later migrated from PHP and MySQL to React, Gatsby, and GraphQL.</p>
            </div>
          </article>

          <div className="case-grid sm:grid-cols-2! xl:grid-cols-4!">
            {projectDetails.map(([title, description], index) => (
              <article
                className="case-block reveal"
                style={{ "--delay": `${(index % 3) * 70}ms` } as React.CSSProperties}
                key={title}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section experience-section"
          id="experience"
          aria-labelledby="experience-heading"
        >
          <SectionHeading id="experience-heading" number="02" eyebrow="Experience">
            From freelance work <br />
            to Pega Systems.
          </SectionHeading>
          <div className="timeline">
            <article className="timeline-item reveal">
              <div className="timeline-date">2025 — present</div>
              <div>
                <span className="company">Pega Systems</span>
                <h3>Frontend Engineer</h3>
                <ul>
                  <li>Developing and maintaining a React component design system.</li>
                  <li>Building cross-platform features with React micro-frontends and a Java backend, integrating REST APIs.</li>
                  <li>
                    Accessibility-first development, including WCAG compliance and screen reader
                    support.
                  </li>
                  <li>Integrating native browser APIs into custom React hooks.</li>
                  <li>Automating tests with Playwright MCP and Chrome DevTools MCP.</li>
                  <li>Planning and discussing UI/UX designs with the UI team.</li>
                </ul>
              </div>
            </article>
            <article className="timeline-item compact reveal">
              <div className="timeline-date">2022 — 2025</div>
              <div>
                <span className="company">Pega Systems</span>
                <h3>Associate Frontend Engineer</h3>
                <ul>
                  <li>Maintained a React component library and implemented Figma designs as React components.</li>
                  <li>Managed shared state with React Context and Redux, and integrated REST and WebSocket backends.</li>
                  <li>Delivered cross-repository user stories with WCAG requirements and maintained test coverage with Jest, React Testing Library, and Playwright.</li>
                  <li>Worked with Google Maps API and Leaflet and built a custom Google Maps API testing library.</li>
                </ul>
              </div>
            </article>
            <article className="timeline-item compact reveal">
              <div className="timeline-date">Jun — Sep 2022</div>
              <div>
                <span className="company">Pega Systems</span>
                <h3>Frontend Developer Intern</h3>
                <p>Fixed bugs in a React component library and worked with React Hooks in an Agile team.</p>
              </div>
            </article>
            <article className="timeline-item reveal">
              <div className="timeline-date">2020 — 2022</div>
              <div>
                <span className="company">Independent</span>
                <h3>Freelance Webmaster</h3>
                <p>
                  Designed websites, built a custom CMS, and worked on SEO. Built a full-stack
                  application with PHP and MySQL and later migrated it to React, Gatsby, and GraphQL.
                </p>
              </div>
            </article>
          </div>
          <div className="impact-header reveal">
            <h3>Selected contributions</h3>
          </div>
          <div className="impact-grid">
            {impactStories.map(({ title, context, contribution }, index) => (
              <article
                className="impact-card reveal"
                style={{ "--delay": `${index * 70}ms` } as React.CSSProperties}
                key={title}
              >
                <span className="impact-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h4 className="mt-6 mb-6 text-2xl leading-tight tracking-tight">{title}</h4>
                {[["Context", context], ["What I did", contribution]].map(([label, description]) => (
                  <div className="impact-row" key={label}>
                    <h5 className="mb-3 text-sm font-semibold">{label}</h5>
                    <p className="text-sm leading-relaxed">{description}</p>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-heading">
          <SectionHeading id="about-heading" number="03" eyebrow="About">
            Curious by nature. <br />
            Thoughtful by practice.
          </SectionHeading>
          <div className="about-grid">
            <div className="about-copy reveal">
              <p className="lead">
                I’m a software engineer based in Kraków, with a focus on accessible frontends and
                the services behind them.
              </p>
              <p>
                I studied Electronic Information Processing at Jagiellonian University, then
                specialised in Machine Learning and Data Science during my master’s at AGH.
              </p>
              <p>
                I started out building freelance websites, then joined Pega as an intern working on
                a React component library. Today my work spans that design system, accessibility,
                and features that connect React and Java.
              </p>
            </div>
            <div className="reveal border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
              <h3 className="mb-5 text-2xl font-semibold tracking-tight">Education</h3>
              <ul className="divide-y divide-[var(--line)]">
                <li className="py-4">
                  <p className="font-semibold">Master’s · Social Informatics</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">AGH University of Krakow · Sept 2021–Jun 2023</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">Specialisation: Machine Learning and Data Science</p>
                </li>
                <li className="py-4">
                  <p className="font-semibold">Bachelor’s · Electronic Information Processing</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">Jagiellonian University · 2018–2021</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-heading">
          <SectionHeading id="skills-heading" number="04" eyebrow="Capabilities">
            Tools I use to <br />
            make ideas real.
          </SectionHeading>
          <div className="skills-list">
            {skills.map(([category, items], index) => (
              <article
                className="skill-row reveal"
                style={{ "--delay": `${(index % 4) * 50}ms` } as React.CSSProperties}
                key={category}
              >
                <h3>{category}</h3>
                <ul role="list">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="contact-orbit" aria-hidden="true">
            KRAKÓW, POLAND · KRZYSZTOF WELC ·
          </div>
          <div className="contact-content reveal">
            <span className="section-kicker" aria-hidden="true">
              <span>05</span>Let’s talk
            </span>
            <h2 id="contact-heading">
              <span className="sr-only">Contact: </span>
              Have something <br />
              interesting in mind?
            </h2>
            <p>Want to talk about design systems, accessible interfaces, or full-stack work? Send me an email or say hello on LinkedIn.</p>
            <a className="email-link" href="mailto:krzysztof.j.welc@gmail.com">
              krzysztof.j.welc@gmail.com
            </a>
            <div className="contact-actions">
              <button className="button contact-button" onClick={copyEmail}>
                {copyState === "copied"
                  ? "Email copied"
                  : copyState === "failed"
                    ? "Copy failed"
                    : "Copy email"}
              </button>
              <span className="sr-only" role="status">
                {copyState === "copied"
                  ? "Email address copied to clipboard."
                  : copyState === "failed"
                    ? "Could not copy. Use the email link instead."
                    : ""}
              </span>
              <a
                className="text-link"
                href="https://linkedin.com/in/krzysztof-welc-51744a200"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Krzysztof Welc</span>
        <span>Designed & built with care in Kraków</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
