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
              Computer engineering and mathematics at Howard University, expected
              May 2030. This page follows the resume: a live tracker, a sentiment
              pipeline with a measured baseline, and models served from Flask.
            </p>
            <div className="hero-actions">
              <a className="button" href={`mailto:${EMAIL}`}>
                Email Dominique
              </a>
              <a className="button button-ghost" href="#work">
                See the work
              </a>
              <a className="text-link" href={`${PUBLIC_URL}/resume-dmv.pdf`}>
                Resume, DC
              </a>
              <a className="text-link" href={`${PUBLIC_URL}/resume-nyc.pdf`}>
                Resume, NJ
              </a>
            </div>
          </div>

          <dl className="dossier">
            <div>
              <dt>School</dt>
              <dd>B.S. Computer Engineering, minor in Mathematics. Howard University, expected May 2030.</dd>
            </div>
            <div>
              <dt>Based</dt>
              <dd>Washington, DC and Park Ridge, NJ</dd>
            </div>
            <div>
              <dt>Now</dt>
              <dd>FinBERT sentiment and tabular models. Coursework so far is Computer Science I.</dd>
            </div>
            <div>
              <dt>Also</dt>
              <dd>Howard soccer starter, NCAA Division I. Captained Haiti’s U17 team.</dd>
            </div>
          </dl>

          <ul className="stats" aria-label="Results">
            <li>
              <b>79%</b>
              <span>Agreement between a TF-IDF baseline and FinBERT on 523 documents</span>
            </li>
            <li>
              <b>0.47</b>
              <span>Macro F1 of that baseline. It misses the rare negative class</span>
            </li>
            <li>
              <b>6</b>
              <span>Stages an application moves through in the internship tracker</span>
            </li>
            <li>
              <b>PyPI</b>
              <span>firebase-populator, published to seed Firestore from a template</span>
            </li>
          </ul>
        </section>

        <section id="work" className="section wrap" data-section aria-labelledby="work-heading">
          <header className="section-intro">
            <p className="kicker">Selected work</p>
            <h2 id="work-heading">The five projects on the resume.</h2>
            <p>
              FinSight leads. The tracker, the price model, DataViz, and the
              package follow.
            </p>
          </header>

          <article className="project">
            <p className="index">01</p>
            <div className="project-copy">
              <h3>FinSight</h3>
              <p className="result">79% agreement · 0.47 macro F1</p>
              <p>
                The pipeline collects a stock’s news from NewsAPI and posts from
                X, scores sentiment with FinBERT, and asks Qwen2.5-7B-Instruct
                for an analyst brief. The brief can cite only features the
                pipeline already computed.
              </p>
              <p>
                A TF-IDF and logistic regression baseline was checked against
                FinBERT labels on 523 documents. They agreed 79% of the time.
                Macro F1 was 0.47, and the baseline misses the rare negative
                class.
              </p>
              <p className="tools">Python · FinBERT · scikit-learn · Qwen2.5-7B-Instruct</p>
              <p className="links">
                <a
                  href="https://github.com/dominiquedes/NLP_Final_Project"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </p>
            </div>
            <div className="project-aside">
              <div className="slip" aria-label="FinSight baseline">
                <p className="slip-kicker">523 documents</p>
                <ol>
                  <li>
                    <span>FinBERT</span>
                    <span>Labels</span>
                  </li>
                  <li>
                    <span>TF-IDF</span>
                    <span>Baseline</span>
                  </li>
                  <li>
                    <span>Logistic regression</span>
                    <span>Baseline</span>
                  </li>
                </ol>
                <div className="slip-out">
                  <p>
                    <strong>79%</strong>
                    <span>Agreement</span>
                  </p>
                  <p>
                    <strong>0.47</strong>
                    <span>Macro F1</span>
                  </p>
                </div>
              </div>
            </div>
          </article>

          <article className="project">
            <p className="index">02</p>
            <div className="project-copy">
              <h3>Internship tracker</h3>
              <p className="result">Paste a posting. Six stages after that.</p>
              <p>
                Sign in and paste a job URL. The app extracts the title, company,
                pay, and location into an editable grid. React is on Vercel. The
                Flask API is on Render.
              </p>
              <p>
                Supabase Auth issues the token. The API creates, edits, and
                deletes applications across six stages. Notes sit on the row, and
                a city list stays on one line until it is opened — “Miami, FL + 3”.
              </p>
              <p className="tools">React · Flask · Supabase · BeautifulSoup</p>
              <p className="links">
                <a
                  href="https://appliedsheets.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live app
                </a>
              </p>
            </div>
            <div className="project-aside">
              <div className="slip" aria-label="Fields pulled from a posting">
                <p className="slip-kicker">Pulled from the URL</p>
                <ol>
                  <li>
                    <span>Title</span>
                    <span>Role</span>
                  </li>
                  <li>
                    <span>Company</span>
                    <span>Employer</span>
                  </li>
                  <li>
                    <span>Pay</span>
                    <span>Compensation</span>
                  </li>
                  <li>
                    <span>Location</span>
                    <span>Condensed</span>
                  </li>
                </ol>
              </div>
            </div>
          </article>

          <article className="project project-solo">
            <p className="index">03</p>
            <div className="project-copy">
              <h3>Airbnb price prediction</h3>
              <p className="result">NYC listings, served from Flask</p>
              <p>
                Location, room-ratio, and amenity features came off NYC listings
                before any model trained. The comparison was a neural network, a
                random forest, and a stacked random forest plus XGBoost.
              </p>
              <p>
                Predictions are served from a Flask REST API and a web dashboard.
              </p>
              <p className="tools">Python · TensorFlow/Keras · scikit-learn · XGBoost · Flask</p>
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
          </article>

          <article className="project">
            <p className="index">04</p>
            <div className="project-copy">
              <h3>DataViz</h3>
              <p className="result">Upload a CSV. Leave with the charts.</p>
              <p>
                The app cleans the file and removes outliers, then draws
                distributions, a correlation heatmap, a PCA projection, and
                K-Means clusters.
              </p>
              <p className="tools">Flask · pandas · scikit-learn · Matplotlib · Seaborn</p>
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
              <div className="slip" aria-label="Charts DataViz draws">
                <p className="slip-kicker">Generated from the file</p>
                <ol>
                  <li>
                    <span>Distributions</span>
                    <span>Columns</span>
                  </li>
                  <li>
                    <span>Heatmap</span>
                    <span>Correlation</span>
                  </li>
                  <li>
                    <span>PCA</span>
                    <span>Projection</span>
                  </li>
                  <li>
                    <span>K-Means</span>
                    <span>Clusters</span>
                  </li>
                </ol>
              </div>
            </div>
          </article>

          <article className="project">
            <p className="index">05</p>
            <div className="project-copy">
              <h3>firebase-populator</h3>
              <p className="result">Published on PyPI, 2024</p>
              <p>
                A Python package that seeds a Firestore collection from a
                template. A field can be a fixed value or a generated one, so a
                batch of documents does not have to be written out by hand.
              </p>
              <p className="tools">Python · Firebase Admin SDK</p>
              <p className="links">
                <a
                  href="https://pypi.org/project/firebase-populator/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PyPI
                </a>
              </p>
            </div>
            <div className="project-aside">
              <Seeder />
            </div>
          </article>

        </section>

        <section id="record" className="section wrap" data-section aria-labelledby="record-heading">
          <header className="section-intro">
            <p className="kicker">Record</p>
            <h2 id="record-heading">Education and experience</h2>
            <p>
              School, two teams, and a summer on expo. The dates match the
              resume.
            </p>
          </header>

          <div className="record">
            <article>
              <p className="meta">Washington, DC · Expected May 2030</p>
              <h3>Howard University</h3>
              <p>
                Bachelor of Science in Computer Engineering, minor in
                Mathematics. Relevant coursework: Computer Science I.
              </p>
            </article>
            <article>
              <p className="meta">NCAA Division I · 2026 – present</p>
              <h3>Howard women’s soccer</h3>
              <p>
                Starter. NEC Rookie of the Week. More than 800 minutes played
                alongside a full engineering course load.
              </p>
            </article>
            <article>
              <p className="meta">Fédération Haïtienne de Football · 2023 – present</p>
              <h3>Haiti U20 national team</h3>
              <p>
                Captained the U17 national team at the 2025 Concacaf
                championship. More than 10 international appearances, with 2
                goals and 5 assists.
              </p>
            </article>
            <article>
              <p className="meta">Park Ridge, NJ · Feb 2026 – Jun 2026</p>
              <h3>The Pier at 192</h3>
              <p>
                Restaurant worker. Took orders, processed payments, and ran expo
                between the dining room and the kitchen during peak service.
              </p>
            </article>
          </div>

          <h3 className="stack-heading">Tools</h3>
          <dl className="stack">
            <div>
              <dt>Languages</dt>
              <dd>Python, JavaScript, SQL, HTML/CSS</dd>
            </div>
            <div>
              <dt>Libraries</dt>
              <dd>React, Flask, scikit-learn, XGBoost, TensorFlow/Keras, Hugging Face Transformers, pandas, NumPy, Matplotlib, Seaborn</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>Supabase (PostgreSQL, Auth), Firebase/Firestore, Git, Vercel, Render, REST APIs</dd>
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
              <span>Resume, DC</span>
              <a href={`${PUBLIC_URL}/resume-dmv.pdf`}>Download PDF</a>
            </li>
            <li>
              <span>Resume, NJ</span>
              <a href={`${PUBLIC_URL}/resume-nyc.pdf`}>Download PDF</a>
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
