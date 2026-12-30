import Image from "next/image";
import type { Shot } from "~/content/projects";
import type { Locale } from "~/lib/i18n";

/** A single screen with native, keyboard-selectable steps. */
export function ProjectPreview({
  shots,
  locale,
}: {
  shots: Shot[];
  locale: Locale;
}) {
  const ar = locale === "ar";
  return (
    <div
      className="project-preview band-shots"
      role="radiogroup"
      style={{
        gridTemplateColumns: `repeat(${shots.length}, minmax(0, 1fr))`,
      }}
      aria-label={ar ? "جولة في المشروع" : "Project walkthrough"}
    >
      {shots.map((shot, index) => (
        <label key={shot.src}>
          <span className="preview-tab">
            <input
              type="radio"
              name="preview"
              aria-label={shot.cap?.[locale] ?? (ar ? "الرئيسية" : "Home")}
              defaultChecked={index === 0}
            />
            {shot.cap?.[locale] ?? (ar ? "الرئيسية" : "Home")}
          </span>
          <span className="preview-screen">
            <Image
              src={shot.src}
              alt={shot.alt[locale]}
              width={shot.w}
              height={shot.h}
              sizes="(max-width: 999px) 92vw, 760px"
              loading={index === 0 ? "eager" : "lazy"}
            />
          </span>
          <span className="preview-caption">{shot.text?.[locale]}</span>
        </label>
      ))}
    </div>
  );
}
