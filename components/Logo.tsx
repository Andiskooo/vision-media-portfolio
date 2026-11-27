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
          fontFamily: "var(--f-body)",
          fontWeight: 600,
          fontSize: 15,
          letterSpacing: "-0.01em",
          color: isWhite ? "rgba(255,255,255,.85)" : "#111",
        }}
      >
        Vision Media
      </span>
    </Link>
  );
}
