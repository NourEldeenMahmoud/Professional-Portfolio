import Link from "next/link";
import { copy } from "~/content/copy";

/** Not-found pages get no params, so this one speaks both languages. */
export default function NotFound() {
  return (
    <main className="lost">
      <div>
        <h1>{copy.en.lost}</h1>
        <Link className="key" href="/en">
          <span>{copy.en.lostBack}</span>
        </Link>
      </div>
      <div lang="ar" dir="rtl">
        <h2>{copy.ar.lost}</h2>
        <Link className="key" href="/ar">
          <span>{copy.ar.lostBack}</span>
        </Link>
      </div>
    </main>
  );
}
