import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const experiments = [
  {
    number: "01",
    title: "The AI Lab",
    description: "Ideas, assistants, and unexpected ways to work with AI.",
    tag: "AI experiments",
    className: "card-lavender",
    symbol: "✳",
    href: "#ai-lab",
  },
  {
    number: "02",
    title: "Connected",
    description:
      "APIs, integrations, and making useful things talk to each other.",
    tag: "APIs + tools",
    className: "card-blue",
    symbol: "⌘",
    href: "#connected",
  },
  {
    number: "03",
    title: "Creative Code",
    description: "Visual play, tiny interactions, and generative experiments.",
    tag: "Creative coding",
    className: "card-peach",
    symbol: "✺",
    href: "#creative-code",
  },
  {
    number: "04",
    title: "Just Because",
    description: "Small curiosities with no bigger purpose than being fun.",
    tag: "Internet toys",
    className: "card-lime",
    symbol: "☺",
    href: "#just-because",
  },
];

function SparkleArt() {
  return (
    <div
      className="art-stage"
      aria-label="Abstract colorful creative shapes"
      role="img"
    >
      <div className="art-sun" />
      <div className="art-orbit" />
      <div className="art-blob art-blob-one" />
      <div className="art-blob art-blob-two" />
      <div className="art-window">
        <div className="window-bar">
          <i />
          <i />
          <i />
        </div>
        <div className="window-content">
          <span className="window-spark">✳</span>
          <span className="window-smile">☺</span>
          <span className="window-dot" />
        </div>
      </div>
      <span className="art-note note-one">✳</span>
      <span className="art-note note-two">✳</span>
      <span className="art-label">A WORK IN PROGRESS, ALWAYS.</span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <SiteHeader active="home" />

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" /> Exploring ideas. Building
            possibilities.
          </div>
          <h1>
            Curious by nature.
            <br />
            <em>Creative by code.</em>
          </h1>
          <p className="hero-description">
            I’m Michelle. I explore the intersection of code, AI, creativity,
            and connected technology—building digital experiences just to see
            what’s possible.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#playground">
              Explore the playground <span>↘</span>
            </a>
            <Link className="button button-outline" href="/about">
              A little about me
            </Link>
          </div>
        </div>
        <SparkleArt />
        <div className="ticker">
          <span>Currently exploring</span>
          <b>AI</b>
          <i>×</i>
          <b>CODE</b>
          <i>×</i>
          <b>CURIOSITY</b>
          <span className="ticker-line" />
        </div>
      </section>

      <section className="about-section wrap section-space" id="about">
        <div className="about-copy">
          <p className="eyebrow">Beyond the browser</p>
          <h2>
            A little more
            <br />
            human<span className="coral">.</span>
          </h2>
          <p>
            When I’m not exploring what technology can do, I’m probably taking
            photos, spending time with favorite people, playing with dogs, or
            finding a new reason to be curious.
          </p>
          <Link className="text-link" href="/about">
            A little more about me <b>↗</b>
          </Link>
        </div>
        <div
          className="photo-collage"
          aria-label="A collage of things that inspire me"
        >
          <div className="photo-card photo-camera">
            <Image
              src="/mosaic-face.jpg"
              alt="Close-up of a weathered sculpted face surrounded by colorful mosaic tiles"
              fill
              sizes="(max-width: 700px) 46vw, 300px"
            />
            <span>LOOK CLOSER</span>
          </div>
          <div className="photo-card photo-sun">
            <Image
              src="/red-rocks.jpg"
              alt="Red Rocks, Colorado. Red sandstone rock formation glowing orange beneath a blue, cloud-streaked sky"
              fill
              sizes="(max-width: 700px) 60vw, 400px"
            />
            <span>OUTSIDE IS NICE</span>
          </div>
          <div className="photo-card photo-dog">
            <Image
              src="/chicken-crossing-road.jpg"
              alt="A russet hen with a bright red comb strutting across a sunny gravel path"
              fill
              sizes="(max-width: 700px) 46vw, 300px"
            />
            <span>GOOD COMPANY</span>
          </div>
          <div className="photo-card photo-blue">
            <Image
              src="/cliffs-of-moher.jpg"
              alt="Pink wildflowers on a grassy clifftop, with sea cliffs and the ocean beyond"
              fill
              sizes="(max-width: 700px) 46vw, 300px"
            />
            <span>TAKE THE SCENIC ROUTE</span>
          </div>
          <span className="collage-doodle">✳</span>
        </div>
      </section>

      <section className="ai-feature wrap" id="ai-lab">
        <div className="ai-heading">
          <p className="eyebrow">
            A little intelligence. A lot of imagination.
          </p>
          <h2>
            The AI Lab<span className="coral">.</span>{" "}
            <span className="new-pill">NEW IDEAS</span>
          </h2>
          <p>
            A place to experiment with AI beyond the chat box. Thoughtful tools,
            playful prompts, and things that connect intelligence to action.
          </p>
          <a
            className="button button-dark"
            href="mailto:michellekaplan.dev@gmail.com?subject=The%20AI%20Lab"
          >
            Explore the lab <span>↗</span>
          </a>
        </div>
        <div className="ai-list">
          <a href="#ai-lab">
            <span className="ai-icon">✳</span>
            <span>
              <b>What should I make?</b>
              <small>Turn a passing thought into a buildable idea.</small>
            </span>
            <i>↗</i>
          </a>
          <a href="#connected">
            <span className="ai-icon">◌</span>
            <span>
              <b>Make things talk</b>
              <small>Connect AI to tools, data, and services.</small>
            </span>
            <i>↗</i>
          </a>
          <a href="#creative-code">
            <span className="ai-icon">✧</span>
            <span>
              <b>Image playground</b>
              <small>Explore visual ideas with code and AI.</small>
            </span>
            <i>↗</i>
          </a>
        </div>
        <div className="ai-sticker">
          <span className="sticker-orbit" />
          <span className="sticker-star">✳</span>
          <span className="sticker-caption">
            Dream it.
            <br />
            Build it.
          </span>
        </div>
      </section>

      <section
        className="playground-section wrap section-space"
        id="playground"
      >
        <div className="section-intro">
          <p className="eyebrow">
            A collection of curiosities <span>↘</span>
          </p>
          <h2>
            The playground<span className="coral">.</span>
          </h2>
          <p>
            Experiments, ideas, and little things that make the internet more
            interesting. Some useful. Some just for fun.
          </p>
        </div>
        <div className="experiment-grid">
          {experiments.map((item) => (
            <a
              className={`experiment-card ${item.className}`}
              href={item.href}
              key={item.number}
            >
              <div className="card-top">
                <span>{item.number} / EXPERIMENT</span>
                <span className="card-arrow">↗</span>
              </div>
              <div className="card-art" aria-hidden="true">
                <span>{item.symbol}</span>
              </div>
              <div className="card-bottom">
                <p className="card-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="text-link">
                  Explore <b>↗</b>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
