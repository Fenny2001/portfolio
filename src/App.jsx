import { useEffect, useRef, useState } from 'react';

const LINKS = {
  email: 'peddimihirsanjeevan2001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mihir-sanjeevan-peddi-7b3b833aa/',
  github: 'https://github.com/Fenny2001',
};

const PROJECTS = [
  {
    id: 'retailiq',
    index: '01',
    name: 'RetailIQ',
    tag: 'AI inventory intelligence for small retailers',
    accent: 'retail',
    live: 'https://retailiq-ufzv.netlify.app/',
    github: 'https://github.com/Fenny2001/retailiq',
    demo: 'demo@retailiq.app / demo1234',
    blurb:
      'Independent stores lose money to stockouts and dead stock because they have no analyst. RetailIQ forecasts demand, flags anomalies, and builds budget-constrained reorder plans — then a Gemini assistant explains every recommendation from real tool results, never invented numbers.',
    points: [
      '7 / 14 / 30-day demand forecasting — backtest WAPE 25.9% vs 31.1% seasonal-naive',
      'Budget-based reorder optimizer with expected-profit estimates',
      'Anomaly detection for unusual sales activity',
      'Gemini tool-calling assistant, grounded in computed metrics',
    ],
    stack: ['React', 'Express', 'Neon Postgres', 'Gemini', 'Netlify', 'Render'],
    note: 'Simulated store data, clearly labelled in the product.',
    metric: { value: '25.9%', label: 'forecast WAPE vs 31.1% baseline' },
  },
  {
    id: 'boston-air',
    index: '02',
    name: 'Boston Air',
    tag: 'Urban air-quality monitoring & PM2.5 prediction',
    accent: 'air',
    live: 'https://boston-air-quality.netlify.app/',
    github: 'https://github.com/Fenny2001/boston-air-quality',
    demo: 'demo@bostonair.app / demo1234',
    blurb:
      'People learn the air is unhealthy after pollution is already high. Boston Air tracks live air quality across 8 Boston neighborhoods, predicts PM2.5 for the next 24 hours, and uses a Gemini assistant to explain what is coming — distinguishing prediction from cause.',
    points: [
      'Real live data from Open-Meteo Air Quality + Weather APIs',
      'ML PM2.5 forecast — backtest MAE 5.0 vs 12.8 persistence baseline',
      'Pollution-spike anomaly detection with early warnings',
      'Gemini assistant explaining trends in everyday language',
    ],
    stack: ['React', 'Express', 'Neon Postgres', 'Gemini', 'Open-Meteo', 'Netlify', 'Render'],
    note: 'Live source and fetch time labelled in the product; limitations documented.',
    metric: { value: '5.0', label: 'PM2.5 forecast MAE vs 12.8 baseline' },
  },
];

const EXPERIENCE = [
  {
    role: 'Data Analyst',
    org: 'VJ Creative Solutions LLC',
    place: 'Remote',
    dates: 'Dec 2026 — Present',
    points: [
      'Build data analytics solutions with SQL and Python (Pandas) to extract, clean, transform, and analyze business datasets.',
      'Write and optimize 10+ SQL queries to retrieve, join, filter, and aggregate data for reporting.',
      'Run exploratory data analysis across multiple datasets for data quality, trends, and patterns.',
      'Design interactive Power BI KPI dashboards for business stakeholders.',
      'Collaborate cross-functionally on requirements, reporting metrics, and data-driven solutions.',
    ],
  },
  {
    role: 'Front-End Developer',
    org: 'JK Techno Hub',
    place: 'Noida, Uttar Pradesh, India',
    dates: 'May 2023 — May 2024',
    points: [
      'Developed and maintained 20+ reusable React components with JavaScript, HTML5, CSS3, and Bootstrap.',
      'Integrated 10+ REST API endpoints with React, backed by Python (Django / Flask).',
      'Managed application state with Redux Toolkit and React Hooks.',
      'Partnered with UI/UX designers and backend developers; resolved 30+ UI and functional issues with cross-browser compatibility.',
      'Used Git / GitHub version control, code reviews, and Postman API testing.',
    ],
  },
];

const SKILLS = [
  { label: 'Programming Languages', items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3'] },
  { label: 'Frontend Development', items: ['React.js', 'Redux Toolkit', 'Next.js', 'Bootstrap', 'Tailwind CSS', 'Material UI', 'Responsive Web Design'] },
  { label: 'Backend & APIs', items: ['Django', 'Flask', 'FastAPI', 'RESTful APIs', 'JSON', 'Node.js', 'Express'] },
  { label: 'Data Analysis & Visualization', items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Excel', 'Tableau', 'Power BI', 'Exploratory Data Analysis', 'KPI Dashboards'] },
  { label: 'Machine Learning & AI', items: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost', 'NLP', 'Deep Learning', 'Model Evaluation', 'Generative AI', 'LLM Integration'] },
  { label: 'Databases', items: ['PostgreSQL', 'Neon Postgres', 'MySQL', 'MongoDB', 'SQLite'] },
  { label: 'Developer Tools & Cloud', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Jupyter Notebook', 'VS Code', 'AWS', 'Netlify', 'Render'] },
  { label: 'Testing & Methodologies', items: ['Jest', 'React Testing Library', 'Pytest', 'Agile', 'Scrum'] },
];

const COURSEWORK = [
  'Database Management',
  'Big Data',
  'Machine Learning',
  'Business Intelligence',
  'Cyber Forensics',
  'Systems Analysis & Design',
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Counter({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / 1400);
          setVal(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function ProjectVisual({ project }) {
  if (project.accent === 'retail') {
    return (
      <div className="visual visual-retail" aria-hidden="true">
        <div className="v-head"><span>Reorder plan · $500 budget</span><strong>$499.80</strong></div>
        {[
          ['Instant Noodles', '×316', '92%'],
          ['Potato Chips 2oz', '×304', '78%'],
          ['Cola 12oz Can', '×49', '34%'],
        ].map(([name, qty, w]) => (
          <div className="v-row" key={name}>
            <span>{name}</span>
            <span className="v-bar"><i style={{ width: w }} /></span>
            <em>{qty}</em>
          </div>
        ))}
        <div className="v-foot">Expected profit $431.40 · Gemini-grounded</div>
      </div>
    );
  }
  return (
    <div className="visual visual-air" aria-hidden="true">
      <div className="v-orb"><strong>AQI</strong><span>live</span></div>
      <div className="v-grid">
        {['Downtown', 'Back Bay', 'Dorchester', 'Roxbury', 'East Boston', 'Charlestown', 'South Boston', 'Jamaica Plain'].map(
          (n, i) => (
            <span key={n} className={`v-pin p${i % 3}`} title={n} />
          )
        )}
      </div>
      <div className="v-foot">8 neighborhoods · PM2.5 next 24h · Open-Meteo live</div>
    </div>
  );
}

export default function App() {
  useReveal();
  const [menu, setMenu] = useState(false);
  const nav = [
    ['About', '#about'],
    ['Projects', '#projects'],
    ['Experience', '#experience'],
    ['Skills', '#skills'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ];

  return (
    <div className="page">
      <header className="nav">
        <a className="brand" href="#top">Mihir<span>.</span>Peddi</a>
        <nav className={menu ? 'open' : ''}>
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>
          ))}
          <a className="nav-cta" href={`mailto:${LINKS.email}`}>Email me</a>
        </nav>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Toggle menu">
          <i /><i /><i />
        </button>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <p className="kicker reveal">Boston, MA — Data · Front-End · AI</p>
          <h1 className="reveal">
            Mihir Sanjeevan<br />
            <em>Peddi</em>
          </h1>
          <p className="hero-role reveal">Data Analyst <span>•</span> Front-End Developer <span>•</span> AI Engineering</p>
          <p className="hero-sub reveal">
            I build live AI products that solve real problems — forecasting, anomaly detection,
            and LLM assistants grounded in real data. Two deployed projects, open to explore below.
          </p>
          <div className="hero-actions reveal">
            <a className="btn btn-solid" href="#projects">See live projects ↓</a>
            <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <div className="stats reveal">
            <div><strong><Counter to={3.73} decimals={2} /></strong><span>Master's GPA / 4.00</span></div>
            <div><strong><Counter to={33} /></strong><span>MSIS credits completed</span></div>
            <div><strong><Counter to={2} /></strong><span>Live AI products deployed</span></div>
            <div><strong><Counter to={20} suffix="+" /></strong><span>React components shipped</span></div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array(2).fill(['SQL', 'Python', 'React', 'Power BI', 'Machine Learning', 'Gemini LLM', 'Forecasting', 'REST APIs', 'PostgreSQL', 'Data Visualization']).flat().map((w, i) => (
              <span key={i}>{w} ✦</span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="section">
          <p className="section-no reveal">01 — About</p>
          <div className="about-grid">
            <h2 className="reveal">Analyst by training.<br /><em>Builder</em> by instinct.</h2>
            <div className="reveal">
              <p>
                I'm a Data Analyst with a year of front-end development experience (React / Python APIs),
                now working with SQL, Python (Pandas), and Power BI. I completed my Master's (MSIS) at
                UMass Boston — 33 credits, 3.73 GPA — with coursework spanning database management,
                big data, machine learning, and business intelligence.
              </p>
              <p>
                My portfolio projects pair statistical models with Gemini-powered assistants that
                explain results in plain language — always grounded in computed tool results,
                with honest baselines, labelled data, and documented limitations.
              </p>
              <p className="about-links">
                <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              </p>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <p className="section-no reveal">02 — Live Projects</p>
          <h2 className="section-title reveal">Shipped, deployed, <em>clickable.</em></h2>
          <div className="projects">
            {PROJECTS.map((p) => (
              <article className={`project reveal accent-${p.accent}`} key={p.id}>
                <div className="project-main">
                  <p className="project-index">{p.index} / {p.tag}</p>
                  <h3>{p.name}</h3>
                  <p className="project-blurb">{p.blurb}</p>
                  <ul>
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <div className="chips">
                    {p.stack.map((s) => <span key={s}>{s}</span>)}
                  </div>
                  <p className="project-note">{p.note}</p>
                  <div className="project-actions">
                    <a className="btn btn-solid" href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>
                    <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                    <span className="demo">Demo login: <code>{p.demo}</code></span>
                  </div>
                </div>
                <div className="project-side">
                  <ProjectVisual project={p} />
                  <div className="metric">
                    <strong>{p.metric.value}</strong>
                    <span>{p.metric.label}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <p className="section-no reveal">03 — Experience</p>
          <h2 className="section-title reveal">Where I've <em>worked.</em></h2>
          <div className="timeline">
            {EXPERIENCE.map((job) => (
              <article className="job reveal" key={job.org}>
                <div className="job-meta">
                  <span className="job-dates">{job.dates}</span>
                  <span>{job.place}</span>
                </div>
                <div>
                  <h3>{job.role} <span>— {job.org}</span></h3>
                  <ul>
                    {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <p className="section-no reveal">04 — Skills</p>
          <h2 className="section-title reveal">The <em>toolkit.</em></h2>
          <div className="skills-grid">
            {SKILLS.map((group) => (
              <div className="skill-card reveal" key={group.label}>
                <h3>{group.label}</h3>
                <div className="chips">
                  {group.items.map((s) => <span key={s}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section">
          <p className="section-no reveal">05 — Education</p>
          <div className="edu reveal">
            <div>
              <h2>University of<br />Massachusetts <em>Boston</em></h2>
              <p className="edu-degree">Master's (MSIS) · Aug 2024 — May 2026</p>
            </div>
            <div className="edu-side">
              <div className="stats compact">
                <div><strong><Counter to={3.73} decimals={2} /></strong><span>Cumulative GPA / 4.00</span></div>
                <div><strong><Counter to={33} /></strong><span>Credits completed</span></div>
              </div>
              <p className="edu-label">Relevant coursework</p>
              <div className="chips">
                {COURSEWORK.map((c) => <span key={c}>{c}</span>)}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact">
          <p className="section-no reveal">06 — Contact</p>
          <h2 className="contact-title reveal">Let's build something<br /><em>useful.</em></h2>
          <p className="reveal">
            Open to data analyst and AI engineering opportunities. The fastest way to reach me is email —
            or connect on LinkedIn and explore the code on GitHub.
          </p>
          <div className="hero-actions reveal">
            <a className="btn btn-solid" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Mihir Sanjeevan Peddi · Boston, MA</span>
        <span>React · Vite · Netlify</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
