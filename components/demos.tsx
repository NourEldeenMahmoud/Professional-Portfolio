"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "~/lib/i18n";

/** Picks the wording for the current language. */
type Say = (en: string, ar: string) => string;

const Key = ({
  children,
  onClick,
  plain,
  disabled,
}: {
  children: ReactNode;
  onClick: () => void;
  plain?: boolean;
  disabled?: boolean;
}) => (
  <button
    type="button"
    className={plain ? "key plain" : "key"}
    onClick={onClick}
    disabled={disabled}
  >
    <span>{children}</span>
  </button>
);

/** Taqyeem: answer a question from its demo bank and see the review. */
function Exam({ say }: { say: Say }) {
  const [picked, setPicked] = useState<number>();
  const right = 7;
  return (
    <div className="paper">
      <h3>
        {say(
          "The perimeter of a square is 28 cm. How long is one side?",
          "إذا كان محيط مربع 28 سم، فما طول ضلعه؟",
        )}
      </h3>
      <ul className="choices">
        {[4, 7, 14, 112].map((n) => (
          <li key={n}>
            <button
              type="button"
              disabled={picked !== undefined}
              className={
                picked === undefined
                  ? ""
                  : n === right
                    ? "right"
                    : n === picked
                      ? "wrong"
                      : "rest"
              }
              onClick={() => setPicked(n)}
            >
              {n} {say("cm", "سم")}
            </button>
          </li>
        ))}
      </ul>
      <div className="answer" aria-live="polite">
        {picked !== undefined && (
          <>
            <p>
              <strong>
                {picked === right
                  ? say("Correct.", "إجابة صحيحة.")
                  : say("Not quite.", "ليست صحيحة.")}
              </strong>{" "}
              {say(
                "A square has four equal sides, so divide 28 by 4.",
                "للمربع أربعة أضلاع متساوية، فنقسم 28 على 4.",
              )}
            </p>
            <Key onClick={() => setPicked(undefined)}>
              {say("Try again", "أعد المحاولة")}
            </Key>
          </>
        )}
      </div>
    </div>
  );
}

/** Balegh: a quiz that survives closing the tab. */
function Resume({ say }: { say: Say }) {
  const total = 20;
  const [at, setAt] = useState(6);
  const [open, setOpen] = useState(true);
  const done = at >= total;
  return (
    <div className={open ? "window" : "window closed"}>
      <div className="tab">
        <span>{say("Balegh quiz", "اختبار بليغ")}</span>
        {open && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={say("Close the tab", "أغلق الصفحة")}
          >
            ×
          </button>
        )}
      </div>
      <div className="pane" aria-live="polite">
        {open ? (
          <>
            <ol className="map" aria-hidden>
              {Array.from({ length: total }, (_, i) => (
                <li key={i} className={i < at ? "done" : i === at ? "now" : ""}>
                  {i + 1}
                </li>
              ))}
            </ol>
            <p className="big">
              {done
                ? say("Finished", "انتهى الاختبار")
                : `${say("Question", "السؤال")} ${at + 1}`}
            </p>
            <p className="keys">
              {done ? (
                <Key onClick={() => setAt(0)}>
                  {say("Start over", "ابدأ من جديد")}
                </Key>
              ) : (
                <Key onClick={() => setAt(at + 1)}>
                  {say("Answer it", "أجب")}
                </Key>
              )}
              <Key plain onClick={() => setOpen(false)}>
                {say("Close the tab", "أغلق الصفحة")}
              </Key>
            </p>
          </>
        ) : (
          <>
            <p className="big">{say("Tab closed", "أُغلقت الصفحة")}</p>
            <Key onClick={() => setOpen(true)}>
              {say("Come back tomorrow", "عد غدًا")}
            </Key>
          </>
        )}
      </div>
    </div>
  );
}

const SOLD = new Set([3, 11, 12, 13, 20, 27, 28, 35, 36, 37, 44]);
/** CinemaVerse: a held seat that nobody pays for comes back by itself. */
function Seats({ say }: { say: Say }) {
  const [held, setHeld] = useState<number[]>([]);
  const [mine, setMine] = useState<number[]>([]);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const all = timers.current;
    return () => all.forEach(clearTimeout);
  }, []);
  const pick = (seat: number) => {
    if (held.includes(seat) || mine.includes(seat)) return;
    setHeld((now) => [...now, seat]);
    timers.current.set(
      seat,
      setTimeout(
        () => setHeld((now) => now.filter((other) => other !== seat)),
        5000,
      ),
    );
  };
  const pay = () => {
    held.forEach((seat) => clearTimeout(timers.current.get(seat)));
    setMine((now) => [...now, ...held]);
    setHeld([]);
  };
  return (
    <div className="hall">
      <div className="beam" aria-hidden />
      <div className="seats" dir="ltr">
        {Array.from({ length: 50 }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${"ABCDE"[Math.floor(i / 10)]}${(i % 10) + 1}`}
            disabled={SOLD.has(i)}
            className={
              mine.includes(i) ? "mine" : held.includes(i) ? "held" : ""
            }
            onClick={() => pick(i)}
          />
        ))}
      </div>
      <div className="till">
        <p aria-live="polite">
          {held.length
            ? say("Held, waiting for payment", "محجوز في انتظار الدفع")
            : mine.length
              ? say("Paid. These are yours.", "تم الدفع. هذه مقاعدك.")
              : say("Pick a seat", "اختر مقعدًا")}
        </p>
        <Key onClick={pay} disabled={!held.length}>
          {say("Pay", "ادفع")}
        </Key>
      </div>
    </div>
  );
}

/** Bookify: two bookings race for one room, and the version settles it. */
function Race({ say }: { say: Say }) {
  const [state, setState] = useState<"idle" | "running" | "done">("idle");
  const [winner, setWinner] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const run = () => {
    setWinner(Math.random() < 0.5 ? 0 : 1);
    setState("running");
    timer.current = setTimeout(() => setState("done"), 1100);
  };
  const guests = [say("Mona", "منى"), say("Karim", "كريم")];
  return (
    <div className={`race ${state} ${winner ? "second" : "first"}`}>
      <div className="lane">
        {guests.map((guest, i) => (
          <div key={guest} className={i === winner ? "guest won" : "guest"}>
            <strong>{guest}</strong>
            <span>
              {state === "done"
                ? i === winner
                  ? say("Booked", "تم الحجز")
                  : say("Refused, the room changed", "رُفض، الغرفة تغيّرت")
                : say("Has version 1", "معه الإصدار 1")}
            </span>
          </div>
        ))}
        <div className="room" aria-live="polite">
          <b>204</b>
          <span>
            {state === "done"
              ? say("Version 2", "الإصدار 2")
              : say("Version 1", "الإصدار 1")}
          </span>
        </div>
      </div>
      <Key
        disabled={state === "running"}
        onClick={state === "done" ? () => setState("idle") : run}
      >
        {state === "done"
          ? say("Reset", "من البداية")
          : say("Book at the same second", "احجزا في اللحظة نفسها")}
      </Key>
    </div>
  );
}

/** BuildSense: the length rule between a graphics card and a case. */
function Fit({ say }: { say: Say }) {
  const room = 300;
  const cards = [245, 330, undefined];
  const [at, setAt] = useState(0);
  const size = cards[at];
  const verdict =
    size === undefined ? "unknown" : size <= room ? "fits" : "clash";
  return (
    <div className="fit">
      <div className="case" dir="ltr">
        <span className="limit">{room} mm</span>
        <div
          className={`card ${verdict}`}
          style={{ width: `${((size ?? 270) / room) * 100}%` }}
        >
          {size === undefined ? "?" : `${size} mm`}
        </div>
      </div>
      <p className="big" aria-live="polite">
        {verdict === "fits"
          ? say("Compatible", "متوافق")
          : verdict === "clash"
            ? say("Too long by 30 mm", "أطول من المساحة بـ30 مم")
            : say("Unknown, the store didn't say", "غير معروف، المتجر لم يذكر")}
      </p>
      <p className="keys">
        {cards.map((card, i) => (
          <Key key={i} plain={i !== at} onClick={() => setAt(i)}>
            {card
              ? `${card} ${say("mm", "مم")}`
              : say("Size missing", "بلا مقاس")}
          </Key>
        ))}
      </p>
    </div>
  );
}

const CODE = {
  en: [
    "repeat 4 times:",
    "go to scrap pile",
    "pick up materials",
    "go to hub",
    "drop all",
  ],
  ar: [
    "كرّر 4 مرات:",
    "روح كومة الخردة",
    "شيل مواد",
    "روح المركز",
    "نزّل الكل",
  ],
};
/** REBOOT: the game's own loop, runnable in both of its languages. */
function Cart({ say, locale }: { say: Say; locale: Locale }) {
  const [lang, setLang] = useState<Locale>("ar");
  const [step, setStep] = useState(-1); // -1 is stopped; 0 to 15 are the lines run
  useEffect(() => {
    if (step < 0 || step > 15) return;
    const timer = setTimeout(() => setStep(step + 1), step % 2 ? 380 : 700);
    return () => clearTimeout(timer);
  }, [step]);
  const running = step >= 0 && step < 16;
  const line = running ? (step % 4) + 1 : 0;
  const atPile = line === 1 || line === 2;
  const loaded = line === 2 || line === 3;
  const trips = step < 0 ? 0 : Math.floor(Math.min(step + 1, 16) / 4);
  return (
    <div className="cart">
      <div className="editor" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
        {CODE[lang].map((text, i) => (
          <code key={text} className={running && i === line ? "now" : ""}>
            {text}
          </code>
        ))}
      </div>
      <div className="road" dir="ltr">
        <span className="spot">{say("Scrap", "الخردة")}</span>
        <span
          className={`wagon ${atPile ? "there" : ""} ${loaded ? "full" : ""}`}
          aria-hidden
        />
        <span className="spot" aria-live="polite">
          {say("Hub", "المركز")} <b>{trips * 4}</b>
        </span>
      </div>
      <p className="keys">
        <Key onClick={() => setStep(0)} disabled={running}>
          {say("Run", "شغّل")}
        </Key>
        {(["ar", "en"] as const).map((l) => (
          <Key key={l} plain={l !== lang} onClick={() => setLang(l)}>
            {l === "ar"
              ? locale === "ar"
                ? "عربي"
                : "Arabic"
              : locale === "ar"
                ? "إنجليزي"
                : "English"}
          </Key>
        ))}
      </p>
    </div>
  );
}

/** Blood Bank: four conditions, all or nothing. */
function Bag({ say }: { say: Say }) {
  const rules = [
    say("Right type", "الفصيلة مناسبة"),
    say("Tested", "مفحوص"),
    say("In date", "داخل الصلاحية"),
    say("Not reserved", "غير محجوز"),
  ];
  const [on, setOn] = useState([true, false, false, false]);
  const count = on.filter(Boolean).length;
  return (
    <div className="blood">
      <div className="bag" aria-hidden>
        <i style={{ height: `${count * 25}%` }} />
      </div>
      <div>
        <ul>
          {rules.map((rule, i) => (
            <li key={rule}>
              <label>
                <input
                  type="checkbox"
                  checked={on[i]}
                  onChange={() => setOn(on.map((v, k) => (k === i ? !v : v)))}
                />
                {rule}
              </label>
            </li>
          ))}
        </ul>
        <p className="big" aria-live="polite">
          {count === 4
            ? say("Safe to give", "يصلح")
            : say("Not yet", "ليس بعد")}
        </p>
      </div>
    </div>
  );
}

/** DVLD: three tests that open one after another. */
function Tests({ say }: { say: Say }) {
  const tests = [
    say("Vision", "النظر"),
    say("Theory", "النظري"),
    say("Road", "العملي"),
  ];
  const [passed, setPassed] = useState(0);
  const [shaken, setShaken] = useState<number>();
  return (
    <div className="tests">
      <ol>
        {tests.map((test, i) => (
          <li key={test}>
            <button
              type="button"
              aria-disabled={i !== passed}
              className={`${i < passed ? "passed" : i === passed ? "open" : "locked"} ${shaken === i ? "no" : ""}`}
              onAnimationEnd={() => setShaken(undefined)}
              onClick={() => {
                if (i === passed) setPassed(i + 1);
                else if (i > passed) setShaken(i);
              }}
            >
              <strong>{test}</strong>
              <span>
                {i < passed
                  ? say("Passed", "اجتازه")
                  : i === passed
                    ? say("Take it", "ادخل الاختبار")
                    : say("Locked", "مغلق")}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className={passed === 3 ? "licence issued" : "licence"}>
        <strong>{say("Driving licence", "رخصة قيادة")}</strong>
        <span aria-live="polite">
          {passed === 3 ? say("Issued", "صدرت") : `${passed} / 3`}
        </span>
        {passed === 3 && (
          <Key onClick={() => setPassed(0)}>
            {say("Next person", "الشخص التالي")}
          </Key>
        )}
      </div>
    </div>
  );
}

const demos: Record<
  string,
  (props: { say: Say; locale: Locale }) => ReactNode
> = {
  taqyeem: Exam,
  balegh: Resume,
  cinemaverse: Seats,
  bookify: Race,
  buildsense: Fit,
  reboot: Cart,
  "blood-bank-desktop": Bag,
  dvld: Tests,
};
export const hasDemo = (slug: string) => slug in demos;

/** The working piece of a project: small, real in its rule, and its own. */
export function Demo({ slug, locale }: { slug: string; locale: Locale }) {
  const Piece = demos[slug]!;
  return (
    <Piece say={(en, ar) => (locale === "ar" ? ar : en)} locale={locale} />
  );
}
