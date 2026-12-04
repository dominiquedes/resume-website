import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import "./App.css";
import Seeder from "./components/Seeder";

const EMAIL = "dominiquedesertb@gmail.com";
const PUBLIC_URL = process.env.PUBLIC_URL || "";

const NAV = [
  { href: "#work", id: "work", label: "Work" },
  { href: "#record", id: "record", label: "Record" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export default function App() {
  const [active, setActive] = useState("");
  const [copyState, setCopyState] = useState("");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const nodes = document.querySelectorAll("section[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.2, 0.5, 0.8] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!copyState) return undefined;
    const timer = window.setTimeout(() => setCopyState(""), 2400);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("Copied");
    } catch {
      setCopyState("Copy blocked — the address is just above");
    }
  }

  return (
    <div className="page">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap bar">
          <a className="brand" href="#top">
            Dominique Desert
          </a>
          <nav aria-label="Page">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={active === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-mail" href={`mailto:${EMAIL}`}>
            Email
          </a>
        </div>
      </header>

      <main id="content">
        <section id="top" className="hero wrap" data-section aria-labelledby="intro-heading">
          <div className="hero-copy">
            <p className="kicker">Software and machine learning internships</p>
            <div className="hero-title">
              <img
                src={`${PUBLIC_URL}/portrait.png`}
                alt="Illustrated portrait of Dominique Desert"
                width="96"
                height="96"
              />
              <h1 id="intro-heading">Dominique Desert</h1>
            </div>
            <p className="lede">
              Computer engineering and mathematics at Howard University, class of
              2030. I ship work with a number on it: a model error, a download
              count, or users who came back.
            </p>
            <div className="hero-actions">
              <a className="button" href={`mailto:${EMAIL}`}>
                Email Dominique
              </a>
              <a className="button button-ghost" href="#work">
                See the work
              </a>
              <a className="text-link" href={`${PUBLIC_URL}/resume.pdf`}>
                Resume PDF
              </a>
            </div>
          </div>

          <dl className="dossier">
            <div>
              <dt>School</dt>
              <dd>B.S. Computer Engineering, minor in Mathematics. Howard University, 2030.</dd>
            </div>
            <div>
              <dt>Based</dt>
              <dd>Washington, DC and Park Ridge, NJ</dd>
            </div>
            <div>
              <dt>Now</dt>
              <dd>Machine learning and computer vision. Learning C and computer architecture.</dd>
            </div>
            <div>
              <dt>Also</dt>
              <dd>Howard soccer starter. Captained Haiti’s U17 national team.</dd>
            </div>
          </dl>

          <ul className="stats" aria-label="Results">
            <li>
              <b>$11.30</b>
              <span>Mean absolute error predicting Airbnb listing prices</span>
            </li>
            <li>
              <b>0.87</b>
              <span>R² for that same neural net, XGBoost, and forest ensemble</span>
            </li>
            <li>
              <b>1,000+</b>
              <span>Downloads of firebase-populator on PyPI</span>
            </li>
            <li>
              <b>200+</b>
              <span>Weekly users of DataViz before hosting costs closed it</span>
            </li>
          </ul>
        </section>

        <section id="work" className="section wrap" data-section aria-labelledby="work-heading">
          <header className="section-intro">
            <p className="kicker">Selected work</p>
            <h2 id="work-heading">Four projects worth opening.</h2>
            <p>
              Each one left the laptop. A model with a measured error, a package
              strangers installed, a tool with a weekly audience, and a tracker
              I use to run my own search.
            </p>
          </header>

          <article className="project">
            <p className="index">01</p>
            <div className="project-copy">
              <h3>Airbnb price model</h3>
              <p className="result">$11.30 MAE · 0.87 R²</p>
              <p>
                Predicted listing prices with a stacked neural network, XGBoost,
                and a random forest. The preprocessing is the part I would walk
                through in an interview: validation, outlier removal, and
                interaction features before any model saw the table.
              </p>
              <p>
                The network was tuned with batch normalization, dropout, and
                Huber loss, so a few extreme listings could not own the error.
                Predictions are served from a Flask REST API and a web dashboard.
              </p>
              <p className="tools">Python · TensorFlow · XGBoost · scikit-learn · Flask</p>
              <p className="links">
                <a
                  href="https://github.com/dominiquedes/airbnb_ml_nn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </p>
            </div>
            <div className="project-aside">
              <div className="slip" aria-label="Ensemble result">
                <p className="slip-kicker">Held-out listings</p>
                <ol>
                  <li>
                    <span>Neural network</span>
                    <span>Huber loss</span>
                  </li>
                  <li>
                    <span>XGBoost</span>
                    <span>Tabular</span>
                  </li>
                  <li>
                    <span>Random forest</span>
                    <span>Ensemble</span>
                  </li>
                </ol>
                <div className="slip-out">
                  <p>
                    <strong>$11.30</strong>
                    <span>MAE</span>
                  </p>
                  <p>
                    <strong>0.87</strong>
                    <span>R²</span>
                  </p>
                </div>
              </div>
            </div>
          </article>

          <article className="project project-solo">
            <p className="index">02</p>
            <div className="project-copy">
              <h3>Internship tracker</h3>
              <p className="result">Paste a posting. Keep the pipeline honest.</p>
              <p>
                Sign in, paste a job URL, and the app pulls the title, company,
                pay, and location into an editable grid. Each application moves
                through five stages. Values stay on one line until you need the
                rest — a city list reads as “Miami, Florida + 3” until it is
                opened.
              </p>
              <p className="tools">React · Flask · Supabase · Web scraping</p>
              <p className="links">
                <a
                  href="https://appliedsheets.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live app
                </a>
                <a
                  href="https://github.com/dominiquedes/internship-tracker"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </p>
            </div>
          </article>

          <article className="project">
            <p className="index">03</p>
            <div className="project-copy">
              <h3>DataViz</h3>
              <p className="result">200+ weekly users, then a clean shutdown</p>
              <p>
                Upload a CSV. The app cleans it, removes outliers, runs PCA and
                K-Means, and draws the charts and a short visual summary. It
                grew to more than 200 weekly users.
              </p>
              <p>
                Hosting costs outgrew the funding, so I closed the free service.
                I left it free until it went offline.
              </p>
              <p className="tools">Flask · Pandas · NumPy · Matplotlib · Seaborn</p>
              <p className="links">
                <a
                  href="https://github.com/dominiquedes/DataViz"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </p>
            </div>
            <div className="project-aside">
              <blockquote className="pull">
                <p>200+</p>
                <footer>weekly users, on a student hosting budget</footer>
              </blockquote>
            </div>
          </article>

          <article className="project">
            <p className="index">04</p>
            <div className="project-copy">
              <h3>firebase-populator</h3>
              <p className="result">1,000+ downloads on PyPI</p>
              <p>
                A Python package that seeds Firestore from a template. Fields can
                be a fixed value or a function of the row index, which is how you
                generate a thousand documents without writing a thousand
                dictionaries by hand.
              </p>
              <p>
                I published it as firebase-populator. The preview uses the same
                template as the README.
              </p>
              <p className="tools">Python · Firebase Admin · Firestore</p>
              <p className="links">
                <a
                  href="https://pypi.org/project/firebase-populator/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PyPI
                </a>
                <a
                  href="https://github.com/dominiquedes/firebase_populator"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </p>
            </div>
            <div className="project-aside">
              <Seeder />
            </div>
          </article>

          <div className="also">
            <h3>Also public</h3>
            <ul>
              <li>
                <a
                  href="https://github.com/dominiquedes/ml_ai_project"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Restaurant tip prediction.
                </a>{" "}
                Linear regression beat the neural net on that dataset, so linear
                regression is the model I recommended.
              </li>
              <li>
                <a
                  href="https://github.com/dominiquedes/sentiment_analysis_crypto"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Crypto sentiment.
                </a>{" "}
                News headlines scored in the browser, with a plain warning that
                it is not investment advice.
              </li>
              <li>
                Sold my first app, CoreIdea, at 15. Still building.
              </li>
            </ul>
          </div>
        </section>

        <section id="record" className="section wrap" data-section aria-labelledby="record-heading">
          <header className="section-intro">
            <p className="kicker">Record</p>
            <h2 id="record-heading">Education and experience</h2>
            <p>
              The engineering is the job. Soccer and a dinner rush are how I
              practice showing up when the schedule is fixed.
            </p>
          </header>

          <div className="record">
            <article>
              <p className="meta">Washington, DC · Expected 2030</p>
              <h3>Howard University</h3>
              <p>
                Bachelor of Science in Computer Engineering, minor in
                Mathematics. Coursework and projects sit in machine learning,
                with C and computer architecture in progress.
              </p>
            </article>
            <article>
              <p className="meta">Student-athlete · 2026 – present</p>
              <h3>Howard women’s soccer</h3>
              <p>
                Starter. NEC Rookie of the Week. More than 800 minutes played.
              </p>
            </article>
            <article>
              <p className="meta">Federation of Haitian Football · 2023 – present</p>
              <h3>Haiti U20 national team</h3>
              <p>
                Captained the U17 national team at Concacaf in 2025. More than
                10 international appearances, with 2 goals and 5 assists.
              </p>
            </article>
            <article>
              <p className="meta">Park Ridge, NJ · Feb 2026 – Jun 2026</p>
              <h3>The Pier</h3>
              <p>
                Restaurant expo. Took orders, processed payments, and coordinated
                food with the kitchen through service.
              </p>
            </article>
          </div>

          <h3 className="stack-heading">Tools</h3>
          <dl className="stack">
            <div>
              <dt>Languages</dt>
              <dd>Python, JavaScript, TypeScript, SQL, HTML/CSS, C</dd>
            </div>
            <div>
              <dt>Frameworks</dt>
              <dd>React, Next.js, Flask, Node.js, Django</dd>
            </div>
            <div>
              <dt>Machine learning</dt>
              <dd>TensorFlow, PyTorch, scikit-learn, XGBoost, pandas, NumPy, Matplotlib, Hugging Face</dd>
            </div>
            <div>
              <dt>Data</dt>
              <dd>Firebase, Firestore, MongoDB, Supabase, Postgres</dd>
            </div>
            <div>
              <dt>Making</dt>
              <dd>Git, Arduino, Fusion 360</dd>
            </div>
          </dl>
        </section>

        <section id="contact" className="section wrap" data-section aria-labelledby="contact-heading">
          <header className="section-intro">
            <p className="kicker">Contact</p>
            <h2 id="contact-heading">I read email.</h2>
            <p>
              Software engineering and machine learning internships. Washington,
              DC and Park Ridge, NJ.
            </p>
          </header>
          <ul className="contact-list">
            <li>
              <span>Email</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button type="button" onClick={copyEmail}>
                {copyState === "Copied" ? "Copied" : "Copy"}
              </button>
            </li>
            <li>
              <span>Phone</span>
              <a href="tel:+18455973162">(845) 597-3162</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/dominique-bernadette-desert"
                target="_blank"
                rel="noopener noreferrer"
              >
                dominique-bernadette-desert
              </a>
            </li>
            <li>
              <span>GitHub</span>
              <a
                href="https://github.com/dominiquedes"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/dominiquedes
              </a>
            </li>
            <li>
              <span>Resume</span>
              <a href={`${PUBLIC_URL}/resume.pdf`}>Download PDF</a>
            </li>
          </ul>
          <p className="copy-status" role="status">
            {copyState}
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>Dominique Desert · Howard University · Computer engineering</p>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}
