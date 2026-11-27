import Image from "next/image";
import { hero, socialProof } from "@/lib/content";
import { HeroFan } from "@/components/HeroFan";
import Magnetic from "@/components/Magnetic";

function Stars() {
  return (
    <span className="proof-stars" aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5 14.9 8.6 21.5 9.5 16.7 14.1 17.9 20.7 12 17.5 6.1 20.7 7.3 14.1 2.5 9.5 9.1 8.6Z"
            fill="#0f9d8f"
          />
        </svg>
      ))}
    </span>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function Calendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function Hero() {
  return (
    <header id="top" className="hero has-blob">
      <span className="glow-blob glow-right" aria-hidden="true" />
      <div className="wrap hero-wrap">
        <div className="hero-top">
          <span className="hero-kicker">{hero.kickerLeft}</span>
          <span className="hero-kicker">{hero.kickerRight}</span>
        </div>

        <h1 className="h-display h-1">
          <span className="hero-line block overflow-hidden">
            <span>{hero.line1}</span>
          </span>
          <span className="hero-line l2 block overflow-hidden">
            <span>
              {hero.line2Before}
              <span className="text-accent">{hero.line2Accent}</span>
              {hero.line2After}
            </span>
          </span>
          <span className="hero-line l3 block overflow-hidden">
            <span>{hero.line3}</span>
          </span>
        </h1>

        <div className="hero-stage">
          <HeroFan />
          <div className="hero-foot">
            <p className="lede hero-fade">{hero.lede}</p>
            <p className="hero-support hero-fade">{hero.support}</p>
            <div className="hero-fade-cta flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href={hero.primary.href} className="btn btn-primary">
                  <Calendar />
                  {hero.primary.label}
                </a>
              </Magnetic>
              <div className="hero-fade proof-row">
                <span className="proof-avatars" aria-hidden="true">
                  {socialProof.avatars.map((a) => (
                    <Image
                      key={a.src}
                      src={a.src}
                      alt=""
                      width={36}
                      height={36}
                      loading="lazy"
                      className="proof-avatar"
                    />
                  ))}
                </span>
                <Stars />
                <span className="proof-text">{socialProof.text}</span>
              </div>
              <a href={hero.secondary.href} className="btn btn-ghost">
                {hero.secondary.label}
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
