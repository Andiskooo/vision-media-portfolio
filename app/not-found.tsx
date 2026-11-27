import Link from "next/link";
import Magnetic from "@/components/Magnetic";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="wrap nf-inner">
        <span className="nf-code" aria-hidden="true">
          404
        </span>
        <p className="nf-text">This scene didn&apos;t make the final cut.</p>
        <Magnetic>
          <Link href="/" className="btn btn-primary">
            Back home
            <svg
              className="m-arrow"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7h9M8 3.5 11.5 7 8 10.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          </Link>
        </Magnetic>
      </div>
    </main>
  );
}
