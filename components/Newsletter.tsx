"use client";

import { useState, type FormEvent } from "react";
import { newsletter } from "@/lib/content";
import Reveal from "./Reveal";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (email.trim().length === 0) return;
    setDone(true);
  }

  return (
    <section id="newsletter">
      <div className="wrap">
        <Reveal className="nl-inner">
          <p className="nl-kicker">
            <span className="dot" aria-hidden="true" />
            {newsletter.kicker}
          </p>
          <h2 className="nl-title">{newsletter.title}</h2>
          <p className="nl-text">{newsletter.text}</p>
          <Reveal delay={1}>
            {done ? (
              <p className="nl-done" role="status">
                {newsletter.done}
              </p>
            ) : (
              <form className="nl-form" onSubmit={onSubmit}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletter.placeholder}
                  aria-label="Email address"
                  className="nl-input"
                />
                <button type="submit" className="nl-button">
                  {newsletter.button}
                </button>
              </form>
            )}
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}
