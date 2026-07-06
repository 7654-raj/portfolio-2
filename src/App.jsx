import './App.css'
import Navbar from '../components/Navbar.jsx'

import whatsappImg from './assets/WhatsApp Image 2026-07-06 at 4.09.36 PM.jpeg'


export default function App() {
  return (
    <div className="bb-app">
      <Navbar />

      {/* HOME / HERO */}
      <header id="home" className="bb-hero">
        <div className="container">
          <div className="bb-hero-grid">
            <div className="bb-hero-copy">
              <p className="bb-pill">Frontend • React • UI/UX</p>
              <h1 className="bb-hero-title">
                Building clean, fast and modern web experiences.
              </h1>
              <p className="bb-hero-sub">
                I’m Rajveer Singh — a developer focused on React applications, polished
                UI, and thoughtful interactions.
              </p>

              <div className="bb-hero-actions">
                <a className="bb-btn bb-btn-primary" href="#projects">
                  View Projects
                </a>
                <a className="bb-btn bb-btn-ghost" href="#contact">
                  Contact Me
                </a>
              </div>

              <div className="bb-hero-stats" role="list">
                <div className="bb-stat" role="listitem">
                  <div className="bb-stat-num">3+</div>
                  <div className="bb-stat-label">Years Learning</div>
                </div>
                <div className="bb-stat" role="listitem">
                  <div className="bb-stat-num">10+</div>
                  <div className="bb-stat-label">Projects</div>
                </div>
                <div className="bb-stat" role="listitem">
                  <div className="bb-stat-num">React</div>
                  <div className="bb-stat-label">First Choice</div>
                </div>
              </div>
            </div>

            <div className="bb-hero-visual" aria-hidden="true">
              <div className="bb-hero-card">
                <img className="bb-hero-img" src={whatsappImg} alt="" />
                <div className="bb-hero-card-glow" />
              </div>

              <div className="bb-floating">
                <div className="bb-float-chip">
                  <i className="bi bi-cpu" />
                  <span>Performance</span>
                </div>
                <div className="bb-float-chip">
                  <i className="bi bi-brush" />
                  <span>Design Systems</span>
                </div>
                <div className="bb-float-chip">
                  <i className="bi bi-lightning-charge" />
                  <span>UI Animations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="bb-section">
        <div className="container">
          <div className="bb-section-head">
            <h2 className="bb-section-title">About</h2>
            <p className="bb-section-sub">A quick snapshot of how I work.</p>
          </div>

          <div className="bb-grid-2">
            <div className="bb-card">
              <h3 className="bb-card-title">What I enjoy</h3>
              <ul className="bb-list">
                <li>Designing responsive layouts</li>
                <li>Building reusable UI components</li>
                <li>Improving UX with micro-interactions</li>
                <li>Writing clean, maintainable code</li>
              </ul>
            </div>

            <div className="bb-card">
              <h3 className="bb-card-title">Toolbox</h3>
              <div className="bb-tags">
                <span className="bb-tag">React</span>
                <span className="bb-tag">Vite</span>
                <span className="bb-tag">Bootstrap</span>
                <span className="bb-tag">Bootstrap Icons</span>
                <span className="bb-tag">JavaScript</span>
                <span className="bb-tag">CSS</span>
              </div>
              <div className="bb-card-footer">
                <a className="bb-link" href="#contact">
                  Let’s build together <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="bb-section bb-section-alt">
        <div className="container">
          <div className="bb-section-head">
            <h2 className="bb-section-title">Skills</h2>
            <p className="bb-section-sub">A balance of UI, logic, and craftsmanship.</p>
          </div>

          <div className="bb-skills">
            {[
              { name: 'React', level: 90, icon: 'bi bi-react' },
              { name: 'JavaScript', level: 85, icon: 'bi bi-code-slash' },
              { name: 'UI Design', level: 80, icon: 'bi bi-palette' },
              { name: 'CSS & Animations', level: 82, icon: 'bi bi-cursor' },
              { name: 'Performance', level: 75, icon: 'bi bi-speedometer2' },
              { name: 'API Integration', level: 70, icon: 'bi bi-plug' },
            ].map((s) => (
              <div className="bb-skill" key={s.name}>
                <div className="bb-skill-top">
                  <div className="bb-skill-icon">
                    <i className={s.icon} />
                  </div>
                  <div className="bb-skill-name">{s.name}</div>
                  <div className="bb-skill-level">{s.level}%</div>
                </div>
                <div className="bb-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.level}>
                  <div className="bb-progress-bar" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="bb-section">
        <div className="container">
          <div className="bb-section-head">
            <h2 className="bb-section-title">Projects</h2>
            <p className="bb-section-sub">A few recent builds (replace with your real ones).</p>
          </div>

          <div className="bb-grid-3">
            {[
              {
                title: 'SaaS Landing UI',
                desc: 'Marketing layout with responsive sections and smooth interactions.',
                chips: ['React', 'CSS', 'Design'],
                cta: '#',
              },
              {
                title: 'Dashboard Components',
                desc: 'Reusable card + chart-style components with consistent spacing.',
                chips: ['Components', 'UX', 'Bootstrap'],
                cta: '#',
              },
              {
                title: 'Portfolio Starter',
                desc: 'Fast Vite/React scaffold with a modern portfolio layout.',
                chips: ['Vite', 'React', 'UI'],
                cta: '#',
              },
            ].map((p) => (
              <article className="bb-card bb-project" key={p.title}>
                <div className="bb-project-top">
                  <div className="bb-project-badge">Featured</div>
                </div>
                <h3 className="bb-card-title">{p.title}</h3>
                <p className="bb-muted">{p.desc}</p>
                <div className="bb-tags">
                  {p.chips.map((c) => (
                    <span className="bb-tag bb-tag-soft" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
                <div className="bb-card-footer">
                  <a className="bb-link" href={p.cta}>
                    See details <i className="bi bi-arrow-right" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bb-section bb-section-alt2">
        <div className="container">
          <div className="bb-section-head">
            <h2 className="bb-section-title">Contact</h2>
            <p className="bb-section-sub">Replace this with your email/links.</p>
          </div>

          <div className="bb-contact">
            <div className="bb-card bb-contact-card">
              <h3 className="bb-card-title">Let’s talk</h3>
              <p className="bb-muted">
                If you have an idea or want to collaborate, send a message.
              </p>

              <div className="bb-contact-actions">
                <a className="bb-btn bb-btn-primary" href="mailto:yourname@example.com">
                  Email Me
                </a>
                <a className="bb-btn bb-btn-ghost" href="#">
                  View Resume
                </a>
              </div>
            </div>

            <div className="bb-contact-meta">
              <div className="bb-meta-row">
                <div className="bb-meta-icon">
                  <i className="bi bi-geo-alt" />
                </div>
                <div>
                  <div className="bb-meta-title">Location</div>
                  <div className="bb-muted">Your City, India</div>
                </div>
              </div>

              <div className="bb-meta-row">
                <div className="bb-meta-icon">
                  <i className="bi bi-envelope" />
                </div>
                <div>
                  <div className="bb-meta-title">Email</div>
                  <div className="bb-muted">yourname@example.com</div>
                </div>
              </div>

              <div className="bb-meta-row">
                <div className="bb-meta-icon">
                  <i className="bi bi-link-45deg" />
                </div>
                <div>
                  <div className="bb-meta-title">Social</div>
                  <div className="bb-muted">GitHub • LinkedIn • X</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bb-footer">
        <div className="container bb-footer-inner">
          <div className="bb-footer-left">
            <span className="bb-footer-logo">Rajveer</span>
            <span className="bb-muted">© {new Date().getFullYear()}</span>
          </div>
          <div className="bb-footer-right">
            <a className="bb-footer-link" href="#home">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}


