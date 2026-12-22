import type { Metadata } from "next";
import Link from "next/link";
import { AboutFunCard } from "@/components/AboutFunCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "About — Michelle Kaplan",
  description:
    "Software engineer, former marketer, and forever curious builder creating accessible, human-centered experiences.",
};

const pillars = [
  {
    number: "01",
    tag: "Mindset",
    title: "Human-centered first",
    description:
      "Being a former marketer trained me to think about the whole user journey—empathy, clarity, and designing experiences that actually feel intuitive.",
    className: "card-lavender",
    symbol: "◎",
  },
  {
    number: "02",
    tag: "Craft",
    title: "Built to be reliable",
    description:
      "I care deeply about accessibility and test-driven development, pairing thoughtful UI work with unit and integration tests that keep things solid.",
    className: "card-blue",
    symbol: "⌘",
  },
  {
    number: "03",
    tag: "Collaboration",
    title: "Teams over silos",
    description:
      "I thrive working cross-functionally—translating goals, trade-offs, and ideas clearly across engineering, product, and design.",
    className: "card-peach",
    symbol: "✺",
  },
  {
    number: "04",
    tag: "Right now",
    title: "Learning in public",
    description:
      "I’m diving into backend fundamentals, APIs, and creative AI integrations by turning this site into a hands-on playground.",
    className: "card-lime",
    symbol: "✳",
  },
];

const toolbox = [
  "JavaScript",
  "TypeScript",
  "React",
  "React Hooks",
  "Next.js",
  "HTML",
  "CSS / SASS",
  "Accessibility (a11y)",
  "Test-Driven Development",
  "Unit & Integration Testing",
  "Human-Centered Design",
  "APIs & AI (exploring)",
];

const quickFacts = [
  { label: "Role", value: "Software Engineer" },
  { label: "Plot twist", value: "Former Marketer" },
  { label: "Based in", value: "Denver, Colorado" },
  { label: "Fuel", value: "Curiosity (+ good company)" },
];

export default function AboutPage() {
  return (
    <main id="top">
      <SiteHeader active="about" />

      {/* Intro + Profile Photo Placeholder */}
      <section className="about-hero wrap">
        <div className="about-hero-copy">
          <div className="eyebrow">
            <span className="status-dot" /> A little more human
          </div>
          <h1>
            Hi, I’m
            <br />
            <em>Michelle</em>
            <span className="ink-dot">.</span>
          </h1>
          <p className="hero-description">
            I’m a software engineer who loves turning curiosity into thoughtful,
            accessible digital experiences—with a marketing brain, a love for
            clean tests, and a habit of asking “what if we try this?”
          </p>
          <div className="about-quick-facts">
            {quickFacts.map((fact) => (
              <div className="quick-fact" key={fact.label}>
                <span>{fact.label}</span>
                <b>{fact.value}</b>
              </div>
            ))}
          </div>
        </div>

        <div className="profile-stage">
          <div className="profile-blob profile-blob-one" aria-hidden="true" />
          <div className="profile-blob profile-blob-two" aria-hidden="true" />
          <figure className="profile-frame">
            <div className="profile-avatar" aria-label="Profile photo placeholder">
              <div className="profile-avatar-circle" aria-hidden="true">
                <span>m</span>
                <b>k</b>
              </div>
              <span className="profile-avatar-hint">
                Drop your photo in <code>public/</code>
              </span>
            </div>
            <figcaption className="profile-caption">
              <span>PROFILE_PHOTO.JPG</span>
              <span>PLACEHOLDER</span>
            </figcaption>
          </figure>
          <span className="profile-sticker" aria-hidden="true">
            Say hi!
          </span>
          <span className="profile-spark" aria-hidden="true">
            ✳
          </span>
        </div>
      </section>

      {/* Story */}
      <section className="story-section wrap">
        <div className="story-label">
          <p className="eyebrow">
            The short version <span>↘</span>
          </p>
          <h2>
            My story<span className="coral">.</span>
          </h2>
        </div>

        <div className="story-body">
          <p className="story-lead">
            My path into software engineering started with marketing—which turns
            out to be a pretty great superpower for building software.
          </p>
          <p>
            Coming from a marketing background gave me a deep empathy for the
            person on the other side of the screen. I naturally think about the
            full user journey, lean on human-centered design, and focus on
            building interfaces that feel intuitive and meaningful—not just
            functional.
          </p>
          <p>
            I have a lot of experience working with cross-functional teams and
            lean on strong communication skills to align goals and keep everyone
            moving in the same direction across disciplines. Translation between
            “big picture” and “implementation details” is kind of my favorite
            space to be in.
          </p>
          <p>
            When I’m building an application, I love test-driven development and
            writing robust unit and integration tests. I’ve used those habits to
            ship accessible web applications with JavaScript, HTML, CSS/SASS,
            React, React Hooks, and more.
          </p>
          <p>
            More than anything, software engineering brings immense excitement
            to my life. There’s always something new to explore—and this
            playground is my space to experiment with AI, connected tools, and
            backend fundamentals one curious project at a time.
          </p>
        </div>
      </section>

      {/* 4 Pastel Pillars */}
      <section className="about-pillars wrap">
        <div className="pillars-header">
          <p className="eyebrow">How I approach the work</p>
          <h2>
            What drives me<span className="coral">.</span>
          </h2>
        </div>
        <div className="experiment-grid">
          {pillars.map((item) => (
            <article
              className={`experiment-card pillar-card ${item.className}`}
              key={item.number}
            >
              <div className="card-top">
                <span>{item.number} / NOTE</span>
                <span aria-hidden="true">{item.symbol}</span>
              </div>
              <div className="card-bottom">
                <p className="card-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Off the Clock */}
      <section className="about-fun wrap">
        <AboutFunCard />
      </section>

      {/* Toolbox */}
      <section className="toolbox-section wrap">
        <div className="toolbox-header">
          <p className="eyebrow">Tools & fundamentals</p>
          <h2>
            In the toolbox<span className="coral">.</span>
          </h2>
        </div>
        <ul className="toolbox-list">
          {toolbox.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      {/* CTA Banner */}
      <section className="about-cta wrap">
        <div>
          <p className="eyebrow">Open to ideas & collaborations</p>
          <h2>
            Let’s build something
            <br />
            together<span className="coral">.</span>
          </h2>
          <p>
            Whether you want to talk code, swap creative AI ideas, or just say
            hello—I’m always glad to connect.
          </p>
        </div>
        <div className="about-cta-actions">
          <Link className="button button-dark" href="/#playground">
            Explore the playground <span>↘</span>
          </Link>
          <a
            className="button button-outline"
            href="mailto:hello@michellekaplan.dev?subject=Let's%20build%20something!"
          >
            Say hello <span>↗</span>
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
