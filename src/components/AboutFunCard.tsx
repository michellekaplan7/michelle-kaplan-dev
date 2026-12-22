"use client";

import { useState, type ReactNode } from "react";

function HobbyIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1.2em"
      height="1.2em"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: "inline-block", verticalAlign: "-0.125em" }}
    >
      {children}
    </svg>
  );
}

const cameraIcon = (
  <HobbyIcon>
    <path d="M4 7h3.5L9 4.5h6L16.5 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
    <circle cx="12" cy="13" r="3.75" />
  </HobbyIcon>
);

const basketballIcon = (
  <HobbyIcon>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2v20M4.93 4.93a10 10 0 0 1 0 14.14M19.07 4.93a10 10 0 0 0 0 14.14" />
  </HobbyIcon>
);

const atomIcon = (
  <HobbyIcon>
    <ellipse cx="12" cy="12" rx="10.5" ry="4" />
    <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.25" fill="currentColor" />
  </HobbyIcon>
);

const pawIcon = (
  <HobbyIcon>
    <ellipse cx="4.5" cy="11.5" rx="1.9" ry="2.5" transform="rotate(-20 4.5 11.5)" />
    <ellipse cx="9" cy="5.75" rx="2" ry="2.75" />
    <ellipse cx="15" cy="5.75" rx="2" ry="2.75" />
    <ellipse cx="19.5" cy="11.5" rx="1.9" ry="2.5" transform="rotate(20 19.5 11.5)" />
    <path d="M12 11.5c-2.6 0-3.4 2.1-4.6 3.5-1 1.1-1.9 1.9-1.9 3.4A2.9 2.9 0 0 0 8.4 21.3c1.4 0 2.2-.7 3.6-.7s2.2.7 3.6.7a2.9 2.9 0 0 0 2.9-2.9c0-1.5-.9-2.3-1.9-3.4-1.2-1.4-2-3.5-4.6-3.5Z" />
  </HobbyIcon>
);

const heartIcon = (
  <HobbyIcon>
    <path d="M12 20.5 3.6 12.1a5.3 5.3 0 0 1 7.5-7.5l.9.9.9-.9a5.3 5.3 0 0 1 7.5 7.5Z" />
  </HobbyIcon>
);

const hobbies = [
  {
    id: "photography",
    label: "Photography",
    symbol: cameraIcon,
    tone: "card-peach",
    headline: "Always chasing good light.",
    note: "I love slowing down to frame everyday moments—golden hour walks, small details, and candid memories. I'm excited to weave my own photos into future experiments on this site.",
    meta: "FAVORITE LENS: WHATEVER'S IN MY HAND",
  },
  {
    id: "dogs",
    label: "Dogs",
    symbol: pawIcon,
    tone: "card-lime",
    headline: "Instant mood booster.",
    note: "If there's a dog in the room, I will absolutely say hi first. Expect at least one dog-inspired AI or weather experiment to sneak onto this playground soon.",
    meta: "SCIENTIFIC STATUS: ALL VERY GOOD DOGS",
  },
  {
    id: "sports",
    label: "Sports",
    symbol: basketballIcon,
    tone: "card-blue",
    headline: "Friendly competition counts.",
    note: "Playing sports keeps me energized, resets my brain after debugging, and reminds me how much I enjoy being part of a great team—on and off the screen.",
    meta: "TEAM ENERGY: 100%",
  },
  {
    id: "people",
    label: "Friends & family",
    symbol: heartIcon,
    tone: "card-lavender",
    headline: "The best part of the week.",
    note: "Hanging out with my favorite people is where the best laughs and random ideas happen—usually over good food, games, or zero plans at all.",
    meta: "OFFLINE > ONLINE",
  },
  {
    id: "learning",
    label: "Curious rabbit holes",
    symbol: atomIcon,
    tone: "card-peach",
    headline: "Forever asking “what if?”",
    note: "Software engineering excites me because there's always something new to discover—right now that means backend APIs, AI tools, and building weird little things just to learn.",
    meta: "CURRENT TAB COUNT: DON'T ASK",
  },
];

export function AboutFunCard() {
  const [activeId, setActiveId] = useState(hobbies[0].id);
  const current = hobbies.find((item) => item.id === activeId) ?? hobbies[0];

  return (
    <div className="about-fun-grid">
      <div className="about-fun-intro">
        <p className="eyebrow">Off the clock</p>
        <h2>
          Click around<span className="coral">.</span>
        </h2>
        <p>
          A few things that fill my energy outside the code editor. Pick one to
          see a little note.
        </p>
        <div className="chip-row" role="tablist" aria-label="Interests">
          {hobbies.map((hobby) => {
            const isActive = hobby.id === activeId;
            return (
              <button
                key={hobby.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`hobby-chip${isActive ? " is-active" : ""}`}
                onClick={() => setActiveId(hobby.id)}
              >
                <span>{hobby.symbol}</span> {hobby.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`hobby-stage ${current.tone}`}
        role="tabpanel"
        aria-live="polite"
      >
        <div className="hobby-stage-top">
          <span>{current.meta}</span>
          <span className="hobby-stage-symbol" aria-hidden="true">
            {current.symbol}
          </span>
        </div>
        <h3>{current.headline}</h3>
        <p>{current.note}</p>
        <span className="hobby-stage-tag">{current.label}</span>
      </div>
    </div>
  );
}
