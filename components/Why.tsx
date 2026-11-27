import { why } from "@/lib/content";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import WhoFor from "./WhoFor";

export default function Why() {
  return (
    <section id="why" className="why has-blob">
      <span className="glow-blob glow-left" aria-hidden="true" />
      <div className="wrap">
        <Reveal>
          <div className="section-label">
            <span className="kicker">
              <span className="dot" aria-hidden="true" />
              {why.kicker}
            </span>
            <hr />
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="h-display h-2">
            <span className="why-line">
              <SplitWords parts={[{ text: why.titleLine1 }]} />
            </span>
            <span className="why-line">
              <SplitWords
                parts={[
                  { text: why.titleAccent, accent: true },
                  { text: why.titleRest },
                ]}
              />
            </span>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <div className="cost-compare">
            <div className="cc-side bad">
              <p className="cc-label">{why.bad.label}</p>
              <div className="cc-priceblock">
                <p className="cc-price">
                  <span className="strike">{why.bad.price}</span>
                  <span className="cc-suffix">{why.bad.suffix}</span>
                </p>
                <span className="cc-rule" aria-hidden="true" />
              </div>
              <p className="cc-sub">{why.bad.body}</p>
            </div>
            <div className="cc-divider">
              <span>{why.divider}</span>
            </div>
            <div className="cc-side good">
              <p className="cc-label">{why.good.label}</p>
              <p className="cc-price">
                {why.good.price}
                <span className="cc-suffix">{why.good.suffix}</span>
              </p>
              <p className="cc-sub">{why.good.body}</p>
              <span className="cc-pill">{why.good.pill}</span>
            </div>
          </div>
        </Reveal>
        <WhoFor />
      </div>
    </section>
  );
}
