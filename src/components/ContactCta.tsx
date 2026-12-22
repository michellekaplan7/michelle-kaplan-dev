"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const CONTACT_EMAIL = "michellekaplan.dev@gmail.com";

// EmailJS identifiers are public by design; they ship in the browser bundle.
const EMAILJS_URL = "https://api.emailjs.com/api/v1.0/email/send-form";
const EMAILJS_SERVICE_ID = "contact_service";
const EMAILJS_TEMPLATE_ID = "contact_form";
const EMAILJS_PUBLIC_KEY = "user_oqnKSuXu3Wqz1b4hywWUw";

type Status = "idle" | "sending" | "sent" | "error";

// Stable ref callback: moves focus when the form and thank-you card swap places.
function focusOnMount(element: HTMLElement | null) {
  element?.focus();
}

export function ContactCta() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [hasSent, setHasSent] = useState(false);

  function showThanks() {
    setHasSent(true);
    setStatus("sent");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);

    // Honeypot: people never see this field, so only bots fill it in.
    if (data.get("website")) {
      showThanks();
      return;
    }
    data.delete("website");
    data.append("service_id", EMAILJS_SERVICE_ID);
    data.append("template_id", EMAILJS_TEMPLATE_ID);
    data.append("user_id", EMAILJS_PUBLIC_KEY);

    setStatus("sending");
    try {
      const response = await fetch(EMAILJS_URL, {
        method: "POST",
        body: data,
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        const reason = await response.text();
        throw new Error(`EmailJS returned ${response.status}: ${reason}`);
      }
      showThanks();
    } catch (error) {
      console.error("Contact form failed to send", error);
      setStatus("error");
    }
  }

  return (
    <section className="about-cta wrap" id="contact">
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
        <button
          type="button"
          className="button button-outline"
          aria-expanded={isOpen}
          aria-controls="contact-panel"
          onClick={() => setIsOpen((open) => !open)}
        >
          Say hello <span aria-hidden="true">{isOpen ? "×" : "↓"}</span>
        </button>
      </div>

      <div className="contact-panel" id="contact-panel" hidden={!isOpen}>
        {status === "sent" ? (
          <div className="contact-thanks">
            <span className="contact-thanks-symbol" aria-hidden="true">
              ✳
            </span>
            <h3 ref={focusOnMount} tabIndex={-1}>
              Message sent!
            </h3>
            <p>Thanks for saying hello. I’ll get back to you soon.</p>
            <button
              type="button"
              className="button button-outline"
              onClick={() => setStatus("idle")}
            >
              Send another
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="user_name">Name</label>
              <input
                ref={hasSent ? focusOnMount : undefined}
                id="user_name"
                name="user_name"
                type="text"
                autoComplete="name"
                placeholder="Lizzie McGuire"
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="user_email">Email</label>
              <input
                id="user_email"
                name="user_email"
                type="email"
                autoComplete="email"
                placeholder="example@email.com"
                required
              />
            </div>
            <div className="contact-field contact-field-wide">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="What’s on your mind?"
                required
              />
            </div>
            <div className="contact-trap" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <div className="contact-footer contact-field-wide">
              <button
                type="submit"
                className="button button-dark"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p>
                Prefer email?{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </div>
            <p className="contact-status contact-field-wide" role="status">
              {status === "error" &&
                "Something went wrong and your message didn’t send. Please try again, or email me directly."}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
