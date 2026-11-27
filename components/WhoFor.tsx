import { whoFor } from "@/lib/content";
import Reveal from "./Reveal";
import WhoStack from "./WhoStack";

export default function WhoFor() {
  return (
    <div className="who-section">
      <Reveal>
        <div className="section-label">
          <span className="kicker">
            <span className="dot" aria-hidden="true" />
            {whoFor.kicker}
          </span>
          <hr />
        </div>
      </Reveal>
      <WhoStack />
    </div>
  );
}
