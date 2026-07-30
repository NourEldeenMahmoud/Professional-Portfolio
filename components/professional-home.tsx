"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { assetUrl } from "~/lib/assets";
import type { Locale } from "~/lib/i18n";
import { professionalProjects } from "~/lib/projects";
import styles from "./professional-home.module.css";

const copy = {
  en: {
    navLabel: "Primary navigation",
    homeLabel: "Nour Eldeen Mahmoud home",
    stackLabel: "Technology stack",
    topLabel: "Back to top",
    work: "Work",
    about: "About",
    skills: "Skills",
    contact: "Contact",
    language: "العربية",
    languageLabel: "View in Arabic",
    eyebrow: "Software engineer / .NET centered",
    titleLead: "Backend depth.",
    titleAccent: "Full-stack delivery.",
    intro:
      "I’m Nour Eldeen Mahmoud, a software engineer focused on dependable backend and full-stack systems. I build across product, data, security, desktop, and mobile while keeping clear architecture and careful validation at the center.",
    role: "Junior .NET Backend / Full-Stack Developer",
    location: "Based in Egypt",
    viewWork: "View selected work",
    downloadCv: "Download CV",
    focusLabel: "Engineering focus",
    focusValue: ".NET backend systems",
    educationLabel: "Education",
    educationValue: "BSc in progress / 2027",
    trainingLabel: "Professional training",
    trainingValue: "DEPI / 6 months",
    workEyebrow: "Selected engineering work",
    workTitle: "Products first. Decisions visible.",
    workIntro:
      "Web products lead this portfolio because they best represent my backend and full-stack direction. Each story keeps contribution boundaries, evidence, and limitations explicit.",
    featured: "Featured web product",
    webCategory: "Web collection",
    desktopCategory: "Desktop software",
    mobileCategory: "Mobile application",
    details: "Explore project details",
    repository: "Repository",
    live: "Live product",
    moreEyebrow: "Additional work",
    moreTitle: "The same engineering care across platforms.",
    aboutEyebrow: "About",
    aboutTitle: "A clear technical center with useful range.",
    aboutBody:
      "I am a software engineer focused on dependable backend and full-stack systems. My work spans product, data, security, desktop, mobile, and interactive projects while keeping .NET engineering, clear architecture, and careful validation at the center.",
    principlesTitle: "How I approach the work",
    principles: [
      [
        "Make the system legible",
        "Clear boundaries and evidence are more useful than hidden cleverness.",
      ],
      [
        "Treat constraints as design inputs",
        "Platform, team, domain, and data limits shape the solution.",
      ],
      [
        "Validate before presenting",
        "Tests, review, repositories, and honest limitations support every claim.",
      ],
    ],
    skillsEyebrow: "Technical profile",
    skillsTitle: "Tools organized around delivery.",
    skillGroups: [
      ["Backend", "C#", ".NET 9", "ASP.NET Core", "Web API", "EF Core"],
      ["Data & security", "SQL Server", "MongoDB", "JWT", "Identity", "Stripe"],
      ["Frontend", "Angular", "TypeScript", "HTML", "CSS", "JavaScript"],
      [
        "Architecture",
        "REST",
        "Clean Architecture",
        "N-tier",
        "Repository",
        "CI",
      ],
    ],
    journeyEyebrow: "Education & training",
    journeyTitle: "Building the foundation deliberately.",
    degree: "Bachelor in Computer Science",
    academy: "MET Academy, Mansoura, Egypt",
    graduation: "Expected graduation / 2027",
    training: "Digital Egypt Pioneers Initiative (DEPI)",
    trainingTrack: "Full Stack .NET Web Developer / 6 months",
    contactEyebrow: "Contact",
    contactTitle: "Let’s discuss the engineering work.",
    contactBody:
      "I am targeting junior .NET backend and full-stack roles, internships, and engineering opportunities where careful implementation and continued learning matter.",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    footer: "Nour Eldeen Mahmoud / Software Engineer",
  },
  ar: {
    navLabel: "التنقل الرئيسي",
    homeLabel: "الصفحة الرئيسية لنور الدين محمود",
    stackLabel: "التقنيات المستخدمة",
    topLabel: "العودة إلى الأعلى",
    work: "الأعمال",
    about: "عني",
    skills: "المهارات",
    contact: "التواصل",
    language: "English",
    languageLabel: "عرض باللغة الإنجليزية",
    eyebrow: "مهندس برمجيات / يرتكز على .NET",
    titleLead: "عمق في الباك إند.",
    titleAccent: "وتنفيذ متكامل.",
    intro:
      "أنا نور الدين محمود، مهندس برمجيات أركز على أنظمة الباك إند والفل ستاك الموثوقة. أعمل عبر المنتجات والبيانات والأمان وتطبيقات سطح المكتب والموبايل، مع بقاء المعمارية الواضحة والتحقق الدقيق في المركز.",
    role: "مطور .NET باك إند وفل ستاك مبتدئ",
    location: "مقيم في مصر",
    viewWork: "استكشف الأعمال المختارة",
    downloadCv: "تحميل السيرة الذاتية",
    focusLabel: "التركيز الهندسي",
    focusValue: "أنظمة الباك إند باستخدام .NET",
    educationLabel: "التعليم",
    educationValue: "بكالوريوس قيد الدراسة / 2027",
    trainingLabel: "التدريب المهني",
    trainingValue: "DEPI / 6 أشهر",
    workEyebrow: "أعمال هندسية مختارة",
    workTitle: "المنتج أولاً. والقرارات واضحة.",
    workIntro:
      "تتصدر منتجات الويب هذا المعرض لأنها تمثل توجهي في الباك إند والفل ستاك بوضوح. تحافظ كل قصة على حدود المساهمة والأدلة والقيود الصريحة.",
    featured: "منتج ويب مميز",
    webCategory: "مجموعة ويب",
    desktopCategory: "برنامج سطح مكتب",
    mobileCategory: "تطبيق موبايل",
    details: "استكشف تفاصيل المشروع",
    repository: "المستودع",
    live: "المنتج المنشور",
    moreEyebrow: "أعمال إضافية",
    moreTitle: "العناية الهندسية نفسها عبر المنصات.",
    aboutEyebrow: "عني",
    aboutTitle: "مركز تقني واضح ونطاق عملي مفيد.",
    aboutBody:
      "أنا مهندس برمجيات أركز على أنظمة الباك إند والفل ستاك الموثوقة. يمتد عملي عبر المنتجات والبيانات والأمان وتطبيقات سطح المكتب والموبايل، مع بقاء هندسة .NET والمعمارية الواضحة والتحقق الدقيق في المركز.",
    principlesTitle: "كيف أتعامل مع العمل",
    principles: [
      ["اجعل النظام مفهوماً", "الحدود الواضحة والأدلة أنفع من الذكاء المخفي."],
      [
        "عامل القيود كمدخلات تصميم",
        "قيود المنصة والفريق والنطاق والبيانات تشكل الحل.",
      ],
      [
        "تحقق قبل العرض",
        "تدعم الاختبارات والمراجعة والمستودعات والقيود الصريحة كل ادعاء.",
      ],
    ],
    skillsEyebrow: "الملف التقني",
    skillsTitle: "أدوات منظمة حول التنفيذ.",
    skillGroups: [
      ["الباك إند", "C#", ".NET 9", "ASP.NET Core", "Web API", "EF Core"],
      [
        "البيانات والأمان",
        "SQL Server",
        "MongoDB",
        "JWT",
        "Identity",
        "Stripe",
      ],
      ["الواجهات", "Angular", "TypeScript", "HTML", "CSS", "JavaScript"],
      ["المعمارية", "REST", "Clean Architecture", "N-tier", "Repository", "CI"],
    ],
    journeyEyebrow: "التعليم والتدريب",
    journeyTitle: "بناء الأساس بصورة مقصودة.",
    degree: "بكالوريوس علوم الحاسب",
    academy: "أكاديمية MET، المنصورة، مصر",
    graduation: "التخرج المتوقع / 2027",
    training: "مبادرة رواد مصر الرقمية (DEPI)",
    trainingTrack: "مطور ويب Full Stack .NET / 6 أشهر",
    contactEyebrow: "التواصل",
    contactTitle: "لنناقش العمل الهندسي.",
    contactBody:
      "أستهدف أدوار الباك إند والفل ستاك للمبتدئين باستخدام .NET والتدريب والفرص الهندسية التي تقدر التنفيذ الدقيق والتعلم المستمر.",
    email: "البريد الإلكتروني",
    linkedin: "LinkedIn",
    github: "GitHub",
    footer: "نور الدين محمود / مهندس برمجيات",
  },
} as const;

export function ProfessionalHome({ locale }: { locale: Locale }) {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const c = copy[locale];
  const alternateLocale = locale === "ar" ? "en" : "ar";
  const featuredProjects = professionalProjects.slice(0, 3);
  const supportingProjects = professionalProjects.slice(3);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.setAttribute("data-reveal-ready", "true");
    const reveals = root.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((element) =>
        element.setAttribute("data-visible", "true"),
      );
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-visible", "true");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 },
    );
    reveals.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [reducedMotion]);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nour Eldeen Mahmoud",
    jobTitle: "Junior .NET Backend / Full-Stack Developer",
    email: "mailto:noureldeendev@gmail.com",
    sameAs: [
      "https://github.com/NourEldeenMahmoud",
      "https://linkedin.com/in/nour-eldeen-eg",
    ],
  };

  return (
    <main ref={rootRef} className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <header className={styles.header}>
        <a className={styles.brand} href="#top" aria-label={c.homeLabel}>
          <span aria-hidden="true">NE</span>
          <strong>Nour Eldeen</strong>
        </a>
        <nav aria-label={c.navLabel}>
          <a href="#work">{c.work}</a>
          <a href="#about">{c.about}</a>
          <a href="#skills">{c.skills}</a>
          <a href="#contact">{c.contact}</a>
        </nav>
        <Link
          className={styles.language}
          href={`/${alternateLocale}`}
          hrefLang={alternateLocale}
          aria-label={c.languageLabel}
        >
          {c.language}
        </Link>
      </header>

      <section id="top" className={styles.hero}>
        <div className={styles.heroCopy} data-reveal>
          <p className={styles.eyebrow}>{c.eyebrow}</p>
          <h1>
            {c.titleLead} <em>{c.titleAccent}</em>
          </h1>
          <p className={styles.heroIntro}>{c.intro}</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryAction} href="#work">
              {c.viewWork} <span aria-hidden="true">↓</span>
            </a>
            <a
              className={styles.secondaryAction}
              href={assetUrl("/learn/downloads/NourEldeen_CV.pdf")}
              target="_blank"
              rel="noreferrer"
            >
              {c.downloadCv} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <dl className={styles.heroFacts}>
            <div>
              <dt>{c.focusLabel}</dt>
              <dd>{c.focusValue}</dd>
            </div>
            <div>
              <dt>{c.educationLabel}</dt>
              <dd>{c.educationValue}</dd>
            </div>
            <div>
              <dt>{c.trainingLabel}</dt>
              <dd>{c.trainingValue}</dd>
            </div>
          </dl>
        </div>

        <aside
          className={styles.portraitComposition}
          data-reveal
          aria-label={c.role}
        >
          <div className={styles.portraitBackdrop} aria-hidden="true" />
          <div className={styles.portraitFrame}>
            <Image
              src={assetUrl("/profile/nour-eldeen.webp")}
              alt={
                locale === "ar" ? "صورة نور الدين محمود" : "Nour Eldeen Mahmoud"
              }
              fill
              priority
              sizes="(max-width: 760px) 72vw, 28vw"
            />
            <span className={styles.portraitMarker} aria-hidden="true">
              NE / 01
            </span>
          </div>
          <div className={styles.profileIdentity}>
            <span>{c.role}</span>
            <strong>Nour Eldeen Mahmoud</strong>
            <small>{c.location}</small>
          </div>
        </aside>
      </section>

      <section id="work" className={styles.workSection}>
        <div className={styles.sectionHeading} data-reveal>
          <p className={styles.eyebrow}>{c.workEyebrow}</p>
          <h2>{c.workTitle}</h2>
          <p>{c.workIntro}</p>
        </div>

        <div className={styles.featuredList}>
          {featuredProjects.map((project, index) => (
            <article
              key={project.slug}
              className={styles.featuredProject}
              data-reveal
            >
              <Link
                className={styles.projectVisual}
                href={`/${locale}/projects/${project.slug}`}
                aria-label={`${c.details}: ${project.title}`}
              >
                <Image
                  src={assetUrl(project.image)}
                  alt={project.imageAlt[locale]}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 900px) 94vw, 58vw"
                />
                <span className={styles.projectNumber}>0{index + 1}</span>
              </Link>
              <div className={styles.projectCopy}>
                <p className={styles.projectType}>{c.featured}</p>
                <h3>{project.title}</h3>
                <p>{project.summary[locale]}</p>
                <p className={styles.projectContext}>
                  {project.context[locale]}
                </p>
                <ul
                  className={styles.tags}
                  aria-label={`${project.title}: ${c.stackLabel}`}
                >
                  {project.stack.slice(0, 6).map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className={styles.projectActions}>
                  <Link href={`/${locale}/projects/${project.slug}`}>
                    {c.details}{" "}
                    <span aria-hidden="true">
                      {locale === "ar" ? "←" : "→"}
                    </span>
                  </Link>
                  <a href={project.repository} target="_blank" rel="noreferrer">
                    {c.repository} <span aria-hidden="true">↗</span>
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      {c.live} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.moreHeading} data-reveal>
          <p className={styles.eyebrow}>{c.moreEyebrow}</p>
          <h2>{c.moreTitle}</h2>
        </div>
        <div className={styles.projectGrid}>
          {supportingProjects.map((project) => (
            <article
              key={project.slug}
              className={styles.projectCard}
              data-reveal
            >
              <Link
                href={`/${locale}/projects/${project.slug}`}
                className={styles.cardVisual}
              >
                <Image
                  src={assetUrl(project.image)}
                  alt={project.imageAlt[locale]}
                  fill
                  sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 24vw"
                />
              </Link>
              <div>
                <span>
                  {project.category === "web"
                    ? c.webCategory
                    : project.category === "desktop"
                      ? c.desktopCategory
                      : c.mobileCategory}
                </span>
                <h3>{project.title}</h3>
                <p>{project.summary[locale]}</p>
                <Link href={`/${locale}/projects/${project.slug}`}>
                  {c.details}{" "}
                  <span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className={styles.aboutSection}>
        <div className={styles.aboutCopy} data-reveal>
          <p className={styles.eyebrow}>{c.aboutEyebrow}</p>
          <h2>{c.aboutTitle}</h2>
          <p>{c.aboutBody}</p>
        </div>
        <div className={styles.principles} data-reveal>
          <h3>{c.principlesTitle}</h3>
          {c.principles.map(([title, description], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <div>
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className={styles.skillsSection}>
        <div className={styles.sectionHeading} data-reveal>
          <p className={styles.eyebrow}>{c.skillsEyebrow}</p>
          <h2>{c.skillsTitle}</h2>
        </div>
        <div className={styles.skillGrid}>
          {c.skillGroups.map(([title, ...items], index) => (
            <article key={title} data-reveal>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.journeySection}>
        <div data-reveal>
          <p className={styles.eyebrow}>{c.journeyEyebrow}</p>
          <h2>{c.journeyTitle}</h2>
        </div>
        <div className={styles.timeline} data-reveal>
          <article>
            <span>2027</span>
            <div>
              <h3>{c.degree}</h3>
              <p>{c.academy}</p>
              <small>{c.graduation}</small>
            </div>
          </article>
          <article>
            <span>DEPI</span>
            <div>
              <h3>{c.training}</h3>
              <p>{c.trainingTrack}</p>
            </div>
          </article>
        </div>
      </section>

      <section id="contact" className={styles.contactSection} data-reveal>
        <p className={styles.eyebrow}>{c.contactEyebrow}</p>
        <h2>{c.contactTitle}</h2>
        <p>{c.contactBody}</p>
        <div className={styles.contactLinks}>
          <a href="mailto:noureldeendev@gmail.com">{c.email}</a>
          <a
            href="https://linkedin.com/in/nour-eldeen-eg"
            target="_blank"
            rel="noreferrer"
          >
            {c.linkedin} ↗
          </a>
          <a
            href="https://github.com/NourEldeenMahmoud"
            target="_blank"
            rel="noreferrer"
          >
            {c.github} ↗
          </a>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>{c.footer}</span>
        <a href="#top" aria-label={c.topLabel}>
          ↑
        </a>
      </footer>
    </main>
  );
}
