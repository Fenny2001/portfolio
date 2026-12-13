import { useEffect, useRef, useState } from 'react';

const LINKS = {
  email: 'peddimihirsanjeevan2001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mihir-sanjeevan-peddi-7b3b833aa/',
  github: 'https://github.com/Fenny2001',
};

const ABOUT = [
  {
    when: '2023 — 2024',
    title: 'Past',
    text: 'I started out building front ends at JK Techno Hub in Noida. Most of my days were React components, wiring them up to REST APIs (Python, Django/Flask on the other side), and fixing the small UI bugs that only show up in one browser. I shipped 20+ reusable components there and learned how much of the job is code reviews, Postman, and patience.',
  },
  {
    when: 'Now',
    title: 'Present',
    text: "I finished my Master's (MSIS) at UMass Boston — 33 credits, 3.73 GPA — and I'm working remotely as a data analyst at VJ Creative Solutions. The work is mostly SQL and Python (Pandas) to clean up business data, then Power BI dashboards so someone else can actually read it. I live in Boston.",
  },
  {
    when: 'Next',
    title: 'Future',
    text: "I want to keep moving toward AI work, but the grounded kind: models that forecast something real, with an assistant that explains the numbers instead of making them up. The two projects below are my attempt at that. Both are live, and both say plainly where their data comes from.",
  },
];

const SKILLS = [
  {
    label: 'Front end',
    items: 'React, JavaScript (ES6+), TypeScript, HTML5, CSS3, Redux Toolkit, Next.js, Bootstrap, Tailwind CSS, Material UI',
  },
  {
    label: 'Data & AI',
    items: 'Python, SQL, Pandas, NumPy, Power BI, Tableau, Excel, Matplotlib, Seaborn, scikit-learn, TensorFlow, PyTorch, XGBoost, LLM integration',
  },
  {
    label: 'Backend & tools',
    items: 'Node.js, Express, Django, Flask, FastAPI, REST APIs, PostgreSQL, MySQL, MongoDB, Git, Docker, Postman, AWS, Netlify, Render',
  },
];

const PROJECTS = [
  {
    id: 'retailiq',
    name: 'RetailIQ',
    live: 'https://retailiq-ufzv.netlify.app/',
    github: 'https://github.com/Fenny2001/retailiq',
    demo: 'demo@retailiq.app / demo1234',
    madeWith: 'React, Express, Neon Postgres, Gemini, Netlify, Render',
    why: 'Small stores mostly guess what to reorder, and guessing wrong means empty shelves or cash sitting in dead stock. I built RetailIQ to do the arithmetic a store owner has no time for: forecast demand for the next 7, 14, or 30 days, flag odd sales days, and turn a fixed budget — say $500 — into a concrete reorder list.',
    points: [
      'Demand forecast backtested at 25.9% WAPE, against 31.1% for a seasonal-naive baseline',
      'Reorder plans that respect a budget and show expected profit per item',
      'A Gemini assistant that answers from the computed numbers, not from thin air',
    ],
    note: 'Honest note: the store data is simulated, and the site says so. I did not have a real store to pull data from.',
  },
  {
    id: 'boston-air',
    name: 'Boston Air',
    live: 'https://boston-air-quality.netlify.app/',
    github: 'https://github.com/Fenny2001/boston-air-quality',
    demo: 'demo@bostonair.app / demo1234',
    madeWith: 'React, Express, Neon Postgres, Gemini, Open-Meteo APIs, Netlify, Render',
    why: 'I wanted to know whether the air in Boston was going to be bad before heading out, not after. Boston Air pulls live air-quality and weather data for 8 neighborhoods, predicts PM2.5 for the next 24 hours, and explains the forecast in plain words — including when it is only a prediction, not a known cause.',
    points: [
      'Real, live data from the Open-Meteo air-quality and weather APIs',
      'PM2.5 forecast backtested at 5.0 MAE, against 12.8 for just repeating the last value',
      'Spike detection, so an unusual pollution hour gets flagged instead of buried in a chart',
    ],
    note: 'The data grid is coarse, so neighborhoods often read similar values. That limitation is written down in the project rather than hidden.',
  },
];

const EXPERIENCE = [
  {
    role: 'Data Analyst',
    org: 'VJ Creative Solutions LLC',
    place: 'Remote',
    dates: 'Dec 2026 — present',
    text: 'I write and tune SQL queries (10+ so far), clean and explore datasets in Python with Pandas, and build Power BI dashboards that track the KPIs the team asks about. A lot of it is sitting with other people to figure out which numbers they actually need.',
  },
  {
    role: 'Front-End Developer',
    org: 'JK Techno Hub',
    place: 'Noida, India',
    dates: 'May 2023 — May 2024',
    text: 'Built 20+ reusable React components with JavaScript, HTML5, CSS3, and Bootstrap, and connected them to 10+ REST endpoints. State lived in Redux Toolkit and React Hooks. I worked alongside the UI/UX and backend folks, fixed 30+ UI and functional issues, and checked everything across browsers before it shipped.',
  },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* A simple 3D-style developer avatar drawn in SVG — no photo, no stock image. */
function DeveloperAvatar() {
  return (
    <svg viewBox="0 0 360 380" role="img" aria-label="Illustration of Mihir with headphones and a laptop" className="avatar-svg">
      <ellipse cx="180" cy="356" rx="104" ry="14" fill="#1c1917" opacity=".12" />
      {/* hoodie */}
      <path d="M78 352 C78 272 108 228 180 228 C252 228 282 272 282 352 Z" fill="#b4532a" />
      <path d="M138 236 C150 262 210 262 222 236 L208 224 C196 240 164 240 152 224 Z" fill="#96431f" />
      <rect x="146" y="318" width="68" height="26" rx="10" fill="#96431f" opacity=".6" />
      <path d="M162 252 L158 286 M198 252 L202 286" stroke="#f3e7d7" strokeWidth="5" strokeLinecap="round" />
      <circle cx="157" cy="292" r="5" fill="#f3e7d7" />
      <circle cx="203" cy="292" r="5" fill="#f3e7d7" />
      {/* head */}
      <rect x="162" y="196" width="36" height="42" rx="14" fill="#cf8a58" />
      <ellipse cx="180" cy="138" rx="66" ry="72" fill="#e8b088" />
      <ellipse cx="116" cy="146" rx="12" ry="17" fill="#dda273" />
      <ellipse cx="244" cy="146" rx="12" ry="17" fill="#dda273" />
      <path d="M112 132 C106 66 142 40 182 40 C228 40 254 72 248 134 C240 102 224 88 198 92 C168 96 150 84 132 100 C120 110 116 122 112 132 Z" fill="#2b2118" />
      <ellipse cx="152" cy="142" rx="7" ry="9" fill="#2b2118" />
      <ellipse cx="208" cy="142" rx="7" ry="9" fill="#2b2118" />
      <circle cx="154.5" cy="139" r="2.4" fill="#fff" />
      <circle cx="210.5" cy="139" r="2.4" fill="#fff" />
      <path d="M138 124 Q152 117 166 123 M194 123 Q208 117 222 124" stroke="#2b2118" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M180 148 Q186 162 178 168" stroke="#c47f4e" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M158 182 Q180 198 202 182" stroke="#8a4b2a" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* headphones */}
      <path d="M108 140 C108 72 252 72 252 140" stroke="#2e3a34" strokeWidth="13" fill="none" strokeLinecap="round" />
      <rect x="92" y="132" width="30" height="52" rx="14" fill="#2e3a34" />
      <rect x="238" y="132" width="30" height="52" rx="14" fill="#2e3a34" />
      <rect x="99" y="142" width="16" height="32" rx="8" fill="#f3e7d7" />
      <rect x="245" y="142" width="16" height="32" rx="8" fill="#f3e7d7" />
      <path d="M262 182 Q258 214 222 218" stroke="#2e3a34" strokeWidth="7" fill="none" strokeLinecap="round" />
      <circle cx="216" cy="218" r="7" fill="#2e3a34" />
      {/* laptop */}
      <rect x="104" y="268" width="152" height="96" rx="12" fill="#33302b" />
      <rect x="114" y="278" width="132" height="76" rx="8" fill="#f3e7d7" />
      <text x="180" y="326" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="30" fontWeight="700" fill="#b4532a">&lt;/&gt;</text>
      <path d="M92 364 L268 364 L282 380 L78 380 Z" fill="#45413a" />
    </svg>
  );
}

function Avatar() {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <figure className="avatar-wrap reveal">
      <div ref={ref} className="avatar" onMouseMove={onMove} onMouseLeave={onLeave}>
        <DeveloperAvatar />
      </div>
      <figcaption>That is roughly me. The hoodie is accurate.</figcaption>
    </figure>
  );
}

function ProjectVisual({ id }) {
  if (id === 'retailiq') {
    return (
      <div className="visual" aria-hidden="true">
        <p className="visual-head">Reorder plan, $500 budget <span>$499.80</span></p>
        {[
          ['Instant Noodles', '×316', '92%'],
          ['Potato Chips 2oz', '×304', '78%'],
          ['Cola 12oz Can', '×49', '34%'],
        ].map(([name, qty, w]) => (
          <div className="visual-row" key={name}>
            <span className="visual-name">{name}</span>
            <span className="visual-bar"><i style={{ width: w }} /></span>
            <span className="visual-qty">{qty}</span>
          </div>
        ))}
        <p className="visual-foot">Expected profit $431.40 on that list.</p>
      </div>
    );
  }
  return (
    <div className="visual visual-air" aria-hidden="true">
      <p className="visual-head">Boston, right now <span>live</span></p>
      <div className="air-grid">
        {['Downtown', 'Back Bay', 'South Boston', 'Dorchester', 'Roxbury', 'East Boston', 'Charlestown', 'Jamaica Plain'].map((n) => (
          <span key={n}><i />{n}</span>
        ))}
      </div>
      <p className="visual-foot">8 neighborhoods, PM2.5 forecast for the next 24 hours.</p>
    </div>
  );
}

export default function App() {
  useReveal();
  const [menu, setMenu] = useState(false);

  const nav = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Experience', '#experience'],
    ['Contact', '#contact'],
  ];

  return (
    <div className="page">
      <header className="nav">
        <a className="brand" href="#top">Mihir Peddi</a>
        <nav className={menu ? 'open' : ''}>
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>
          ))}
        </nav>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Toggle menu">
          <i /><i /><i />
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="kicker reveal">Boston, MA</p>
            <h1 className="reveal">Hello, I am Mihir Sanjeevan Peddi.</h1>
            <p className="hero-roles reveal">Data analyst. Front-end developer before that. Working my way into AI.</p>
            <p className="hero-sub reveal">
              I spent a year building React interfaces in Noida, then came to Boston for a
              Master's at UMass Boston. These days I work with SQL, Python, and Power BI, and
              in my own time I build small AI products that are actually deployed — you can
              click through both of them below, demo logins included.
            </p>
            <p className="currently reveal">
              <span>Currently</span> doing data work at VJ Creative Solutions and looking for
              my next role in data or AI.
            </p>
            <div className="hero-actions reveal">
              <a className="btn btn-solid" href={`mailto:${LINKS.email}?subject=${encodeURIComponent('Resume request — Mihir Sanjeevan Peddi')}`}>
                Get my resume
              </a>
              <a className="text-link" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="text-link" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
          <Avatar />
        </section>

        <section id="about" className="section">
          <h2 className="reveal">About me</h2>
          <div className="about">
            {ABOUT.map((row) => (
              <div className="about-row reveal" key={row.title}>
                <p className="about-when">{row.when}</p>
                <div>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="learning reveal">
            Things I am learning right now: how to evaluate LLM answers properly instead of
            eyeballing them, and how much forecasting you can squeeze out of a simple model
            before reaching for a bigger one.
          </p>
        </section>

        <section id="skills" className="section">
          <h2 className="reveal">Skills</h2>
          <p className="section-intro reveal">The honest list — things I have used in work or in the projects below.</p>
          <dl className="skills reveal">
            {SKILLS.map((group) => (
              <div className="skill-row" key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projects" className="section">
          <h2 className="reveal">Projects</h2>
          <p className="section-intro reveal">Two things I built end to end and put online. Both have a demo login so you do not have to sign up to look around.</p>
          {PROJECTS.map((p, i) => (
            <article className={`project reveal ${i % 2 ? 'project-flip' : ''}`} key={p.id}>
              <div className="project-text">
                <h3>{p.name}</h3>
                <p className="made-with">Made with: {p.madeWith}</p>
                <p>{p.why}</p>
                <ul>
                  {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <p className="project-note">{p.note}</p>
                <p className="project-links">
                  <a href={p.live} target="_blank" rel="noreferrer">Live site</a>
                  <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                  <span>Demo login: <code>{p.demo}</code></span>
                </p>
              </div>
              <ProjectVisual id={p.id} />
            </article>
          ))}
        </section>

        <section id="experience" className="section">
          <h2 className="reveal">Experience</h2>
          {EXPERIENCE.map((job) => (
            <article className="job reveal" key={job.org}>
              <p className="job-dates">{job.dates}</p>
              <div>
                <h3>{job.role}, {job.org} <span>· {job.place}</span></h3>
                <p>{job.text}</p>
              </div>
            </article>
          ))}

          <div className="education reveal">
            <h3>Education</h3>
            <p>
              University of Massachusetts Boston — Master's (MSIS), August 2024 to May 2026.
              33 credits, 3.73 GPA. Coursework I actually enjoyed: database management, big
              data, machine learning, business intelligence, cyber forensics, and systems
              analysis &amp; design.
            </p>
          </div>
        </section>

        <section id="contact" className="section">
          <h2 className="reveal">Want to…</h2>
          <div className="want">
            <div className="reveal">
              <h3>Offer a job opportunity?</h3>
              <p>I am looking for data analyst or AI roles. If you have something that fits, I would like to hear about it.</p>
              <a className="text-link" href={`mailto:${LINKS.email}?subject=${encodeURIComponent('Job opportunity — Mihir Sanjeevan Peddi')}`}>Email me</a>
            </div>
            <div className="reveal">
              <h3>Connect?</h3>
              <p>Happy to talk with other developers and analysts in Boston or anywhere else. No pitch, just a conversation.</p>
              <a className="text-link" href={LINKS.linkedin} target="_blank" rel="noreferrer">Find me on LinkedIn</a>
            </div>
            <div className="reveal">
              <h3>Build something?</h3>
              <p>If you need a dashboard, a forecast, or a small AI tool and want a second pair of hands, take a look at my code first.</p>
              <a className="text-link" href={LINKS.github} target="_blank" rel="noreferrer">See my GitHub</a>
            </div>
          </div>
          <p className="contact-email reveal">
            Or just write to <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </p>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Mihir Sanjeevan Peddi</span>
        <span>Built with React, hosted on Netlify. Boston, MA.</span>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
}
