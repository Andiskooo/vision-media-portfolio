import { hero } from "@/lib/content";
import { HeroFan } from "@/components/HeroFan";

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
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
