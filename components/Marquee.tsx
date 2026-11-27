import { marqueeItems } from "@/lib/content";

export default function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee reveal" aria-label="AI tools">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div
            key={half}
            className="marquee-half"
            aria-hidden={half === 1}
          >
            {doubled
              .slice(
                half * marqueeItems.length,
                half * marqueeItems.length + marqueeItems.length,
              )
              .map((item) => (
                <span key={`${half}-${item.name}`} className="marquee-item">
                  {item.name}
                  {item.version && <em>{item.version}</em>}
                  <span aria-hidden="true" className="marquee-sep">
                    ✺
                  </span>
                </span>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
