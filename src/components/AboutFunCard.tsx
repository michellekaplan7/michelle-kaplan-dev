"use client";

import { useState } from "react";

const hobbies = [
  {
    id: "photography",
    label: "Photography",
    symbol: "◎",
    tone: "card-peach",
    headline: "Always chasing good light.",
    note: "I love slowing down to frame everyday moments—golden hour walks, small details, and candid memories. I'm excited to weave my own photos into future experiments on this site.",
    meta: "FAVORITE LENS: WHATEVER'S IN MY HAND",
  },
  {
    id: "dogs",
    label: "Dogs",
    symbol: "♡",
    tone: "card-lime",
    headline: "Instant mood booster.",
    note: "If there's a dog in the room, I will absolutely say hi first. Expect at least one dog-inspired AI or weather experiment to sneak onto this playground soon.",
    meta: "SCIENTIFIC STATUS: ALL VERY GOOD DOGS",
  },
  {
    id: "sports",
    label: "Sports",
    symbol: "✺",
    tone: "card-blue",
    headline: "Friendly competition counts.",
    note: "Playing sports keeps me energized, resets my brain after debugging, and reminds me how much I enjoy being part of a great team—on and off the screen.",
    meta: "TEAM ENERGY: 100%",
  },
  {
    id: "people",
    label: "Friends & family",
    symbol: "☼",
    tone: "card-lavender",
    headline: "The best part of the week.",
    note: "Hanging out with my favorite people is where the best laughs and random ideas happen—usually over good food, games, or zero plans at all.",
    meta: "OFFLINE > ONLINE",
  },
  {
    id: "learning",
    label: "Curious rabbit holes",
    symbol: "✳",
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
