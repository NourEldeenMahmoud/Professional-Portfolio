"use client";

import Link from "next/link";
import { useRef } from "react";

export type Entry = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export function Menu({
  entries,
  open: openLabel,
  close: closeLabel,
}: {
  entries: Entry[];
  open: string;
  close: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const shut = () => ref.current?.close();
  return (
    <>
      <button
        type="button"
        className="sun"
        data-sun
        aria-label={openLabel}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <i />
        <i />
      </button>
      <dialog ref={ref} className="menu" aria-label={openLabel}>
        <button
          type="button"
          className="sun shut"
          aria-label={closeLabel}
          onClick={shut}
        >
          <i />
          <i />
        </button>
        <ul className="wrap">
          {entries.map((entry) => (
            <li key={entry.href}>
              <Link href={entry.href} className="to" onClick={shut}>
                {entry.label}
              </Link>
              {entry.children && (
                <span className="kids">
                  {entry.children.map((child) => (
                    <Link key={child.href} href={child.href} onClick={shut}>
                      {child.label}
                    </Link>
                  ))}
                </span>
              )}
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
