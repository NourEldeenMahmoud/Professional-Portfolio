import Image from "next/image";
import type { Shot } from "~/content/projects";
import type { Locale } from "~/lib/i18n";
import { Clip } from "./clip";

/** A picture that stands off the page and throws a shadow away from the sun. */
export function Lit({
  shot,
  locale,
  className = "",
  depth = 0,
  sizes,
  eager = false,
}: {
  shot: Shot;
  locale: Locale;
  className?: string;
  depth?: number;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <div className={`lit ${className}`} data-lit={depth}>
      <svg className="cast" aria-hidden>
        <polygon />
      </svg>
      {shot.clip ? (
        <Clip
          src={shot.clip}
          poster={shot.src}
          w={shot.w}
          h={shot.h}
          label={shot.alt[locale]}
        />
      ) : (
        <Image
          src={shot.src}
          width={shot.w}
          height={shot.h}
          alt={shot.alt[locale]}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
        />
      )}
    </div>
  );
}
