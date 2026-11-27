"use client";

export default function SplitWords({
  parts,
}: {
  parts: { text: string; accent?: boolean }[];
}) {
  let key = 0;
  return (
    <>
      {parts.map((part, pi) =>
        part.text
          .split(" ")
          .filter(Boolean)
          .map((word) => {
            const i = key++;
            return (
              <span key={`${pi}-${i}`} className="w-wrap">
                <span
                  className={`w-inner${part.accent ? " accent" : ""}`}
                  style={{ transitionDelay: `${(i * 0.05).toFixed(2)}s` }}
                >
                  {word}
                </span>
                <span className="w-space"> </span>
              </span>
            );
          }),
      )}
    </>
  );
}
