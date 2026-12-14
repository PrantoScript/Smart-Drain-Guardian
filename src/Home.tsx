import "./Home.css";

const features = [
  {
    number: "01",
    icon: "📷",
    title: "Drainage Issue Reporting",
    description:
      "Submit drainage complaints with photographs, descriptions and location information.",
  },
  {
    number: "02",
    icon: "🤖",
    title: "AI-Assisted Detection",
    description:
      "Planned computer vision analysis to identify visible waste and drainage blockage indicators.",
  },
  {
    number: "03",
    icon: "📍",
    title: "Location-Based Monitoring",
    description:
      "Visualize reported drainage concerns and understand their geographical distribution.",
  },
  {
    number: "04",
    icon: "⚠️",
    title: "Risk Awareness",
    description:
      "Categorize reported drainage conditions to support maintenance prioritization.",
  },
  {
    number: "05",
    icon: "📊",
    title: "Smart Dashboard",
    description:
      "Organize submitted reports and review drainage conditions through a central dashboard.",
  },
  {
    number: "06",
    icon: "🌊",
    title: "Urban Waterlogging Awareness",
    description:
      "Support community awareness about drainage problems and potential waterlogging concerns.",
  },
];

const steps = [
  [
    "01",
    "Report an Issue",
    "Upload a drainage photograph and provide its location.",
  ],
  [
    "02",
    "Image Analysis",
    "The planned AI module examines visible drainage conditions.",
  ],
  [
    "03",
    "Risk Assessment",
    "The system organizes findings into understandable risk categories.",
  ],
  [
    "04",
    "Review & Respond",
    "Reports can be reviewed to help prioritize maintenance.",
  ],
];

type HomeProps = {
  onLogin: () => void;
  onGetStarted: () => void;
};

function Home({ onLogin, onGetStarted }: HomeProps) {
  return (
    <div className="home-page" id="home">
      <nav className="home-navbar">
        <a href="#home" className="home-logo">
          <span className="logo-icon">◈</span>
          <span>
            Smart Drain <b>Guardian</b>
          </span>
        </a>

        <div className="home-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#process">How It Works</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="home-actions">
          <button className="login-btn" onClick={onLogin}>
            Login
          </button>
          <button className="start-btn" onClick={onGetStarted}>
            Get Started ↗
          </button>
        </div>
      </nav>

      <div className="bangla-marquee">
        <div className="marquee-track">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <span key={item}>
              পরিচ্ছন্ন ড্রেন, নিরাপদ বাংলাদেশ। <b>✦</b>
            </span>
          ))}
        </div>
      </div>

      <main>
        {/* HERO */}
        <section className="home-hero">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="live-dot" />
              INTELLIGENT DRAINAGE SOLUTION · BANGLADESH
            </div>

            <h1>
              Smarter Drainage.
              <br />
              <span>Safer Cities.</span>
            </h1>

            <p className="hero-description">
              Discover a smarter approach to drainage monitoring. Report visible
              blockages, identify drainage concerns and support cleaner, safer
              urban communities through intelligent technology.
            </p>

            <div className="hero-buttons">
              <button className="start-btn" onClick={onGetStarted}>
                Explore Platform ↗
              </button>

              <a href="#about" className="learn-btn">
                Discover More ↓
              </a>
            </div>

            <div className="hero-note">
              <span>✦</span> A Smarter Bangladesh Starts with Cleaner Drainage.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />

            <div className="drain-photo">
              <div className="photo-overlay" />
              <div className="photo-top-label">
                <span className="live-dot" />
                URBAN DRAINAGE
              </div>
              <div className="photo-bottom-label">
                <span>01</span>
                <div>
                  <b>Drainage Intelligence</b>
                  <small>Cleaner infrastructure. Safer communities.</small>
                </div>
              </div>
            </div>

            <div className="floating-card card-top">
              <span className="float-icon">◉</span>
              <div>
                <b>Smart Monitoring</b>
                <small>Drainage issue awareness</small>
              </div>
            </div>

            <div className="floating-card card-bottom">
              <span className="float-icon">⌖</span>
              <div>
                <b>Location Based Reports</b>
                <small>Connecting communities</small>
              </div>
            </div>

            <div className="visual-label">BANGLADESH · SMART CITY</div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="home-about" id="about">
          <div className="about-visual">
            <div className="about-image" />
            <div className="about-image-caption">
              <span>OUR MISSION</span>
              <b>Cleaner Drains. Better Cities.</b>
            </div>
          </div>

          <div className="about-content">
            <span className="section-tag">ABOUT SMART DRAIN GUARDIAN</span>

            <h2>
              Making urban drainage
              <span> smarter and safer.</span>
            </h2>

            <p>
              Blocked drains, unmanaged waste and poor drainage conditions can
              increase the risk of urban waterlogging. Identifying these
              problems early is an important step towards cleaner cities.
            </p>

            <p>
              Smart Drain Guardian is an AI-assisted platform designed to
              collect drainage reports, analyze visible blockage indicators from
              submitted images and categorize reported conditions by risk.
            </p>

            <p>
              By combining image analysis, location-based reporting and
              centralized monitoring, the system aims to support better drainage
              awareness and maintenance prioritization in Bangladesh.
            </p>

            <a href="#features" className="about-link">
              Discover Our Features ↗
            </a>
          </div>
        </section>

        {/* FEATURES */}
        <section className="home-feature-section" id="features">
          <div className="section-heading">
            <span className="section-tag">WHAT WE OFFER</span>
            <h2>
              Intelligent Tools for
              <span> Cleaner Cities.</span>
            </h2>
            <p>
              A connected approach to drainage reporting, monitoring and risk
              awareness.
            </p>
          </div>

          <div className="home-features">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-top">
                  <span className="feature-number">{feature.number}</span>
                  <span className="feature-icon">{feature.icon}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="home-process" id="process">
          <div className="section-heading">
            <span className="section-tag">HOW IT WORKS</span>
            <h2>
              From Drainage Issue
              <span> to Action.</span>
            </h2>
            <p>A simple workflow designed for smarter drainage awareness.</p>
          </div>

          <div className="process-grid">
            {steps.map(([number, title, description]) => (
              <article className="process-card" key={number}>
                <span className="process-number">{number}</span>
                <div className="process-line" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="home-cta">
          <div className="cta-glow" />
          <span className="section-tag">A CLEANER TOMORROW</span>
          <h2>
            Let's build a<span> smarter drainage future.</span>
          </h2>
          <p>
            Better drainage awareness begins with identifying problems and
            sharing information.
          </p>
          <button className="start-btn" onClick={onGetStarted}>
            Explore Smart Drain Guardian ↗
          </button>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="home-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="home-logo">
              <span className="logo-icon">◈</span>
              <span>
                Smart Drain <b>Guardian</b>
              </span>
            </div>
            <p>
              Intelligent drainage monitoring and urban waterlogging awareness
              for a cleaner, safer future.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#features">Features</a>
            <a href="#process">How It Works</a>
          </div>

          <div className="footer-column">
            <h4>Platform</h4>
            <a href="#features">Issue Reporting</a>
            <a href="#features">Drainage Monitoring</a>
            <a href="#features">Risk Awareness</a>
          </div>

          <div className="footer-column">
            <h4>Contact</h4>
            <a href="#contact">Get in Touch</a>
            <a href="#contact">Support</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Smart Drain Guardian. All rights reserved.</span>
          <span>
            Designed for a Cleaner Bangladesh <b>✦</b>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default Home;
