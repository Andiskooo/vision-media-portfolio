import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "teal" | "white";
  priority?: boolean;
};

export default function Logo({ variant = "teal", priority = false }: LogoProps) {
  const isWhite = variant === "white";
  return (
    <Link
      href="/"
      aria-label="Vision Media — home"
      className="flex shrink-0 items-center gap-[10px] whitespace-nowrap"
    >
      <Image
        src={isWhite ? "/logo-white.png" : "/logo.png"}
        alt="Vision Media"
        width={51}
        height={22}
        priority={priority}
      />
      <span
        style={{
          fontFamily: "var(--f-brand)",
          fontWeight: 900,
          fontStyle: "italic",
          fontSize: 17,
          letterSpacing: "-0.03em",
          textTransform: "uppercase",
          lineHeight: 1,
          color: isWhite ? "#fff" : "#111",
        }}
      >
        Vision Media
      </span>
    </Link>
  );
}
