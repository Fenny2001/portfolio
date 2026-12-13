import { useEffect, useRef, useState } from 'react';

const LINKS = {
  email: 'peddimihirsanjeevan2001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mihir-sanjeevan-peddi-7b3b833aa/',
  github: 'https://github.com/Fenny2001',
};

const ROLES = ['Data Analyst', 'Front-End Developer', 'AI Engineer'];

const ABOUT = [
  {
    title: 'Past',
    icon: '◐',
    text: 'I started in front-end development at JK Techno Hub in Noida (May 2023 – May 2024), building 20+ reusable React components and integrating 10+ REST API endpoints backed by Python (Django / Flask). That year taught me how real products get shipped — Redux Toolkit state, code reviews, Postman testing, and resolving 30+ UI and functional issues across browsers.',
  },
  {
    title: 'Present',
    icon: '●',
    text: "I completed my Master's (MSIS) at UMass Boston — 33 credits, 3.73 GPA, with coursework in database management, big data, machine learning, and business intelligence. Today I'm a Data Analyst at VJ Creative Solutions LLC (remote), working with SQL, Python (Pandas), and Power BI to turn business datasets into KPI dashboards and data-driven decisions.",
  },
  {
    title: 'Future',
    icon: '◑',
    text: "I'm building toward AI engineering: live products that pair statistical models with Gemini-powered assistants grounded in real tool results. RetailIQ and Boston Air are deployed and clickable below — forecasting, anomaly detection, and LLM explanations with honest baselines. Next, I want to bring that combination to a team solving real-world problems.",
  },
];

const SKILLS = [
  {
    label: 'Front End',
    items: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Redux Toolkit', 'Next.js', 'Bootstrap', 'Tailwind CSS', 'Material UI', 'Responsive Web Design'],
  },
  {
    label: 'Data & AI',
    items: ['Python', 'SQL', 'Pandas', 'NumPy', 'Power BI', 'Tableau', 'Excel', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost', 'NLP', 'Deep Learning', 'Model Evaluation', 'Generative AI', 'LLM Integration', 'Exploratory Data Analysis', 'KPI Dashboards'],
  },
  {
    label: 'Backend & Tools',
    items: ['Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'RESTful APIs', 'JSON', 'PostgreSQL', 'Neon Postgres', 'MySQL', 'MongoDB', 'SQLite', 'Git', 'GitHub', 'Docker', 'Postman', 'Jupyter Notebook', 'VS Code', 'AWS', 'Netlify', 'Render', 'Jest', 'React Testing Library', 'Pytest', 'Agile', 'Scrum'],
  },
];

const PROJECTS = [
  {
    id: 'retailiq',
    name: 'RetailIQ',
    tag: 'AI inventory intelligence for small retailers',
    accent: 'retail',
    live: 'https://retailiq-ufzv.netlify.app/',
    github: 'https://github.com/Fenny2001/retailiq',
    demo: 'demo@retailiq.app / demo1234',
    madeWith: 'React, Express, Neon Postgres, Gemini LLM, Netlify, Render',
    blurb:
      'Independent stores lose money to stockouts and dead stock because they have no analyst. RetailIQ forecasts demand, flags anomalies, and builds budget-constrained reorder plans — then a Gemini assistant explains every recommendation from computed tool results, never invented numbers.',
    points: [
      '7 / 14 / 30-day demand forecasting — backtest WAPE 25.9% vs 31.1% seasonal-naive',
      'Budget-based reorder optimizer with expected-profit estimates',
      'Anomaly detection for unusual sales activity',
    ],
    note: 'Simulated store data, clearly labelled in the product.',
    metric: { value: '25.9%', label: 'forecast WAPE vs 31.1% baseline' },
  },
  {
    id: 'boston-air',
    name: 'Boston Air',
    tag: 'Urban air-quality monitoring & PM2.5 prediction',
    accent: 'air',
    live: 'https://boston-air-quality.netlify.app/',
    github: 'https://github.com/Fenny2001/boston-air-quality',
    demo: 'demo@bostonair.app / demo1234',
    madeWith: 'React, Express, Neon Postgres, Gemini LLM, Open-Meteo APIs, Netlify, Render',
    blurb:
      'People learn the air is unhealthy after pollution is already high. Boston Air tracks live air quality across 8 Boston neighborhoods, predicts PM2.5 for the next 24 hours, and uses a Gemini assistant to explain what is coming — distinguishing prediction from cause.',
    points: [
      'Real live data from Open-Meteo Air Quality + Weather APIs',
      'ML PM2.5 forecast — backtest MAE 5.0 vs 12.8 persistence baseline',
      'Pollution-spike anomaly detection with early warnings',
    ],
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
      'SQL + Python (Pandas) analytics solutions; 10+ optimized SQL queries',
      'Exploratory data analysis and interactive Power BI KPI dashboards',
    ],
  },
  {
    role: 'Front-End Developer',
    org: 'JK Techno Hub',
    place: 'Noida, Uttar Pradesh, India',
    dates: 'May 2023 — May 2024',
    points: [
      '20+ reusable React components; 10+ REST API endpoints with Python (Django / Flask)',
      'Redux Toolkit state, Git/GitHub reviews, Postman testing, 30+ issues resolved',
    ],
  },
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
      { threshold: 0.1 }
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

/* 3D-style developer avatar, pure inline SVG — no external image */
function DeveloperAvatar() {
  return (
    <svg viewBox="0 0 360 380" role="img" aria-label="3D-style illustration of Mihir as a developer with a laptop" className="avatar-svg">
      <defs>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2c29b" />
          <stop offset="1" stopColor="#d99a68" />
        </linearGradient>
        <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c5cff" />
          <stop offset="1" stopColor="#4a2fd6" />
        </linearGradient>
        <linearGradient id="hoodieShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".28" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a2b4f" />
          <stop offset="1" stopColor="#17102a" />
        </linearGradient>
        <linearGradient id="laptop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b3555" />
          <stop offset="1" stopColor="#12172e" />
        </linearGradient>
        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#19e3c2" />
          <stop offset="1" stopColor="#2f7bff" />
        </linearGradient>
        <radialGradient id="cheek" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ff9d8a" stopOpacity=".65" />
          <stop offset="1" stopColor="#ff9d8a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* soft ground shadow */}
      <ellipse cx="180" cy="356" rx="112" ry="16" fill="#000" opacity=".35" />

      {/* body / hoodie */}
      <path d="M78 352 C78 272 108 228 180 228 C252 228 282 272 282 352 Z" fill="url(#hoodie)" />
      <path d="M78 352 C78 272 108 228 180 228 C252 228 282 272 282 352 Z" fill="url(#hoodieShade)" />
      <path d="M138 236 C150 262 210 262 222 236 L208 224 C196 240 164 240 152 224 Z" fill="#3c24b8" />
      <rect x="146" y="318" width="68" height="26" rx="10" fill="#3c24b8" opacity=".55" />
      <path d="M162 252 L158 286 M198 252 L202 286" stroke="#e9e4ff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="157" cy="292" r="5" fill="#e9e4ff" />
      <circle cx="203" cy="292" r="5" fill="#e9e4ff" />

      {/* neck + head */}
      <rect x="162" y="196" width="36" height="42" rx="14" fill="#cf8a58" />
      <ellipse cx="180" cy="138" rx="66" ry="72" fill="url(#skin)" />
      <ellipse cx="116" cy="146" rx="12" ry="17" fill="#e3a878" />
      <ellipse cx="244" cy="146" rx="12" ry="17" fill="#e3a878" />

      {/* hair */}
      <path d="M112 132 C106 66 142 40 182 40 C228 40 254 72 248 134 C240 102 224 88 198 92 C168 96 150 84 132 100 C120 110 116 122 112 132 Z" fill="url(#hair)" />
      <path d="M132 78 C150 58 186 52 210 64" stroke="#6a55a8" strokeWidth="7" strokeLinecap="round" fill="none" opacity=".8" />

      {/* face */}
      <ellipse cx="152" cy="142" rx="7" ry="9" fill="#221638" />
      <ellipse cx="208" cy="142" rx="7" ry="9" fill="#221638" />
      <circle cx="154.5" cy="139" r="2.4" fill="#fff" />
      <circle cx="210.5" cy="139" r="2.4" fill="#fff" />
      <path d="M138 124 Q152 117 166 123 M194 123 Q208 117 222 124" stroke="#3a2b4f" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M180 148 Q186 162 178 168" stroke="#c47f4e" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M158 182 Q180 198 202 182" stroke="#8a4b2a" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="132" cy="170" r="15" fill="url(#cheek)" />
      <circle cx="228" cy="170" r="15" fill="url(#cheek)" />

      {/* headphones */}
      <path d="M108 140 C108 72 252 72 252 140" stroke="#19e3c2" strokeWidth="13" fill="none" strokeLinecap="round" />
      <rect x="92" y="132" width="30" height="52" rx="14" fill="#14213d" />
      <rect x="238" y="132" width="30" height="52" rx="14" fill="#14213d" />
      <rect x="99" y="142" width="16" height="32" rx="8" fill="#19e3c2" />
      <rect x="245" y="142" width="16" height="32" rx="8" fill="#19e3c2" />
      <path d="M262 182 Q258 214 222 218" stroke="#14213d" strokeWidth="7" fill="none" strokeLinecap="round" />
      <circle cx="216" cy="218" r="7" fill="#19e3c2" />

      {/* laptop */}
      <g>
        <rect x="104" y="268" width="152" height="96" rx="12" fill="url(#laptop)" />
        <rect x="114" y="278" width="132" height="76" rx="8" fill="url(#screen)" opacity=".92" />
        <text x="180" y="326" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="30" fontWeight="700" fill="#081226">&lt;/&gt;</text>
        <path d="M92 364 L268 364 L282 380 L78 380 Z" fill="#1b2342" />
      </g>

      {/* sparkles */}
      <path d="M62 92 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4 Z" fill="#ffd166" />
      <path d="M300 70 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 Z" fill="#19e3c2" />
      <circle cx="316" cy="150" r="6" fill="#ff7ab6" />
      <circle cx="48" cy="196" r="5" fill="#2f7bff" />
    </svg>
  );
}

function Tilt({ children, className = '' }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 12}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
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
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, []);

  const nav = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Experience', '#experience'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ];

  return (
    <div className="page">
      <div className="bg-shapes" aria-hidden="true">
        <span className="shape s1" /><span className="shape s2" /><span className="shape s3" />
        <span className="shape s4" /><span className="shape s5" />
      </div>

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
        {/* HERO — m7mad.dev format: Hello! I am … / rotating roles / intro / resume / picture */}
        <section className="hero">
          <div className="hero-copy">
            <p className="kicker reveal">Boston, MA · Open to data &amp; AI roles</p>
            <h1 className="reveal">
              Hello! I am<br />
              <em>Mihir Sanjeevan Peddi</em>
            </h1>
            <p className="hero-roles reveal" aria-live="polite">
              {ROLES.map((r, i) => (
                <span key={r} className={i === roleIdx ? 'role active' : 'role'}>{r}</span>
              ))}
            </p>
            <p className="hero-sub reveal">
              I'm a Data Analyst with a year of front-end development experience (React / Python APIs),
              a Master's (MSIS) from UMass Boston, and two live AI products that solve real problems —
              forecasting, anomaly detection, and Gemini assistants grounded in real data.
              I'm looking forward to exploring new opportunities to grow as an AI engineer.
            </p>
            <div className="hero-actions reveal">
              <a
                className="btn btn-solid"
                href={`mailto:${LINKS.email}?subject=${encodeURIComponent('Resume request — Mihir Sanjeevan Peddi')}`}
              >
                Get my resume
              </a>
              <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">View LinkedIn</a>
              <a className="btn" href="#projects">See live projects ↓</a>
            </div>
            <div className="stats reveal">
              <div><strong><Counter to={3.73} decimals={2} /></strong><span>Master's GPA / 4.00</span></div>
              <div><strong><Counter to={33} /></strong><span>MSIS credits completed</span></div>
              <div><strong><Counter to={2} /></strong><span>Live AI products deployed</span></div>
              <div><strong><Counter to={20} suffix="+" /></strong><span>React components shipped</span></div>
            </div>
          </div>

          <div className="hero-art reveal">
            <Tilt className="avatar-card">
              <div className="blob" aria-hidden="true" />
              <DeveloperAvatar />
              <span className="float-chip chip-react">React</span>
              <span className="float-chip chip-python">Python</span>
              <span className="float-chip chip-sql">SQL</span>
              <span className="float-chip chip-gemini">Gemini AI</span>
              <span className="float-badge">● Live products below</span>
            </Tilt>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array(2).fill(['SQL', 'Python', 'React', 'Power BI', 'Machine Learning', 'Gemini LLM', 'Forecasting', 'REST APIs', 'PostgreSQL', 'Data Visualization']).flat().map((w, i) => (
              <span key={i}>{w} ✦</span>
            ))}
          </div>
        </div>

        {/* ABOUT — Past / Present / Future */}
        <section id="about" className="section">
          <p className="section-no reveal">About My</p>
          <h2 className="section-title reveal">Past, present, <em>future.</em></h2>
          <div className="about-grid">
            {ABOUT.map((card) => (
              <Tilt key={card.title} className="about-card reveal">
                <span className="about-icon" aria-hidden="true">{card.icon}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </Tilt>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <p className="section-no reveal">Skills</p>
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

        {/* PROJECTS */}
        <section id="projects" className="section">
          <p className="section-no reveal">Projects</p>
          <h2 className="section-title reveal">Shipped, deployed, <em>clickable.</em></h2>
          <div className="projects">
            {PROJECTS.map((p) => (
              <article className={`project reveal accent-${p.accent}`} key={p.id}>
                <Tilt className="project-visual-wrap">
                  <ProjectVisual project={p} />
                  <div className="metric">
                    <strong>{p.metric.value}</strong>
                    <span>{p.metric.label}</span>
                  </div>
                </Tilt>
                <div className="project-main">
                  <p className="project-index">{p.tag}</p>
                  <h3>{p.name}</h3>
                  <p className="made-with"><strong>Made with:</strong> {p.madeWith}</p>
                  <p className="project-blurb">{p.blurb}</p>
                  <ul>
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <p className="project-note">{p.note}</p>
                  <div className="project-actions">
                    <a className="btn btn-solid" href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>
                    <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                    <span className="demo">Demo login: <code>{p.demo}</code></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <p className="section-no reveal">Experience</p>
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

        {/* EDUCATION */}
        <section id="education" className="section">
          <p className="section-no reveal">Education</p>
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

        {/* WANT TO */}
        <section id="contact" className="section">
          <p className="section-no reveal">Want To</p>
          <h2 className="section-title reveal">Let's <em>talk.</em></h2>
          <div className="want-grid">
            <Tilt className="want-card reveal">
              <h3>offer job opportunity?</h3>
              <p>
                I'm open to data analyst and AI engineering opportunities. With experience across
                front-end development, SQL / Python analytics, and live LLM products, I'd love to
                discuss a role or project you have in mind.
              </p>
              <a className="btn btn-solid" href={`mailto:${LINKS.email}?subject=${encodeURIComponent('Job opportunity — Mihir Sanjeevan Peddi')}`}>
                Email me ↗
              </a>
            </Tilt>
            <Tilt className="want-card reveal">
              <h3>Connect?</h3>
              <p>
                Networking is key in tech. Whether you're a fellow developer, analyst, or builder,
                I'd love to chat and learn more about your work — let's grab a virtual coffee.
              </p>
              <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </Tilt>
            <Tilt className="want-card reveal">
              <h3>Build something?</h3>
              <p>
                I have a passion for building web applications that solve complex problems —
                dashboards, forecasting tools, AI assistants. Explore my code, then let's create
                something amazing together.
              </p>
              <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            </Tilt>
          </div>
          <p className="contact-email reveal">
            <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </p>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Mihir Sanjeevan Peddi. All Rights Reserved</span>
        <span>Boston, MA · React · Vite · Netlify</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
