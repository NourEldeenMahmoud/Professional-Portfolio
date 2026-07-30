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
    experience: "Background",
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
    proofPoints: [
      ["07", "Selected projects"],
      ["37", "Certificates"],
      ["06", "Months of DEPI training"],
      ["2027", "Expected graduation"],
    ],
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
      "I am a software engineer focused on dependable backend and full-stack systems. My work spans product, data, security, desktop, and mobile applications while keeping .NET engineering, clear architecture, and careful validation at the center.",
    aboutBodySecondary:
      "I currently specialize in ASP.NET Core applications, RESTful APIs, Entity Framework Core, payment integration, and background processing. I also use AI-assisted workflows deliberately to explore solutions and maintain high code-quality standards.",
    capabilitiesTitle: "What I bring to a team",
    capabilities: [
      [
        "Backend systems",
        "APIs, identity, payments, jobs, data access, and domain workflows.",
      ],
      [
        "Full-stack delivery",
        "Products carried from database and architecture through usable interfaces.",
      ],
      [
        "Cross-platform range",
        "Connected web, desktop, and mobile applications sharing one system.",
      ],
      [
        "Engineering discipline",
        "Clear boundaries, SOLID principles, documentation, tests, and review.",
      ],
    ],
    skillsEyebrow: "Technical profile",
    skillsTitle: "Tools organized around delivery.",
    skillGroups: [
      [
        "Backend",
        "C#",
        ".NET 9",
        "ASP.NET Core MVC",
        "Web API",
        "REST",
        "EF Core",
        "LINQ",
        "Dapper",
        "JWT",
      ],
      [
        "Frontend",
        "Angular",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Responsive Design",
        "JavaScript",
      ],
      [
        "Architecture",
        "Clean Architecture",
        "N-tier",
        "3-Tier",
        "Repository + Unit of Work",
        "SOLID",
      ],
      ["Data", "SQL Server", "T-SQL", "MongoDB", "Database Design"],
      [
        "Delivery & tools",
        "Git",
        "Swagger",
        "Postman",
        "Stripe",
        "Hangfire",
        "Serilog",
      ],
      [
        "AI-assisted development",
        "Context Engineering",
        "Harness Engineering",
        "AI Workflows",
        "Prompt Design",
        "Cursor",
        "Claude",
        "OpenCode",
      ],
    ],
    journeyEyebrow: "Education, training & credentials",
    educationCardLabel: "Academic foundation",
    degree: "Bachelor in Computer Science",
    academy: "MET Academy, Mansoura, Egypt",
    graduation: "Expected graduation / 2027",
    gpa: "GPA / 3.2",
    courseworkTitle: "Relevant coursework",
    coursework: [
      "Software Engineering",
      "System Analysis & Design",
      "Web Programming",
      "Mobile App Development",
      "Database Management",
      "Data Structures & Algorithms",
    ],
    trainingCardLabel: "Professional training / 6 months",
    training: "Digital Egypt Pioneers Initiative (DEPI)",
    trainingTrack: "Full Stack .NET Web Developer",
    trainingDescription:
      "A national upskilling initiative combining technical software-development training with hands-on project work.",
    trainingOutcome:
      "Graduation project / Bookify, a full-stack hotel reservation system.",
    credentialsTitle: "Selected credentials",
    credentialsIntro:
      "A verified learning record spanning 37 completed course and program certificates.",
    credentials: [
      "DEPI — Full Stack .NET Web Developer",
      "DEPI — Business English Track",
      "Entity Framework Core Fundamentals",
      "Introduction to RESTful API",
      "Secure APIs with JWT, Roles & Policies",
      "SOLID Principles",
      "Database Fundamentals & T-SQL",
    ],
    contactEyebrow: "Contact",
    contactTitle: "Let’s discuss the engineering work.",
    contactBody:
      "I am targeting junior .NET backend and full-stack roles, internships, and engineering opportunities where careful implementation and continued learning matter.",
    email: "Email",
    whatsapp: "WhatsApp",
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
    experience: "التعليم",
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
    proofPoints: [
      ["07", "مشاريع مختارة"],
      ["37", "شهادة"],
      ["06", "أشهر من تدريب DEPI"],
      ["2027", "التخرج المتوقع"],
    ],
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
    aboutBodySecondary:
      "أتخصص حالياً في تطبيقات ASP.NET Core وواجهات RESTful API وEntity Framework Core وتكامل المدفوعات ومعالجة المهام الخلفية. كما أستخدم سير عمل مدعوماً بالذكاء الاصطناعي لاستكشاف الحلول والحفاظ على جودة الكود.",
    capabilitiesTitle: "ما أقدمه للفريق",
    capabilities: [
      [
        "أنظمة الباك إند",
        "واجهات API والهوية والمدفوعات والمهام والبيانات وتدفقات النطاق.",
      ],
      [
        "تنفيذ فل ستاك",
        "منتجات تمتد من قاعدة البيانات والمعمارية إلى واجهات قابلة للاستخدام.",
      ],
      [
        "نطاق متعدد المنصات",
        "تطبيقات ويب وسطح مكتب وموبايل متصلة بنظام مشترك.",
      ],
      ["انضباط هندسي", "حدود واضحة ومبادئ SOLID وتوثيق واختبارات ومراجعة."],
    ],
    skillsEyebrow: "الملف التقني",
    skillsTitle: "أدوات منظمة حول التنفيذ.",
    skillGroups: [
      [
        "الباك إند",
        "C#",
        ".NET 9",
        "ASP.NET Core MVC",
        "Web API",
        "REST",
        "EF Core",
        "LINQ",
        "Dapper",
        "JWT",
      ],
      [
        "الواجهات",
        "Angular",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Responsive Design",
        "JavaScript",
      ],
      [
        "المعمارية",
        "Clean Architecture",
        "N-tier",
        "3-Tier",
        "Repository + Unit of Work",
        "SOLID",
      ],
      ["البيانات", "SQL Server", "T-SQL", "MongoDB", "Database Design"],
      [
        "أدوات التنفيذ",
        "Git",
        "Swagger",
        "Postman",
        "Stripe",
        "Hangfire",
        "Serilog",
      ],
      [
        "تطوير مدعوم بالذكاء الاصطناعي",
        "Context Engineering",
        "Harness Engineering",
        "AI Workflows",
        "Prompt Design",
        "Cursor",
        "Claude",
        "OpenCode",
      ],
    ],
    journeyEyebrow: "التعليم والتدريب والشهادات",
    educationCardLabel: "الأساس الأكاديمي",
    degree: "بكالوريوس علوم الحاسب",
    academy: "أكاديمية MET، المنصورة، مصر",
    graduation: "التخرج المتوقع / 2027",
    gpa: "المعدل التراكمي / 3.2",
    courseworkTitle: "المقررات ذات الصلة",
    coursework: [
      "هندسة البرمجيات",
      "تحليل وتصميم النظم",
      "برمجة الويب",
      "تطوير تطبيقات الموبايل",
      "إدارة قواعد البيانات",
      "هياكل البيانات والخوارزميات",
    ],
    trainingCardLabel: "تدريب مهني / 6 أشهر",
    training: "مبادرة رواد مصر الرقمية (DEPI)",
    trainingTrack: "مطور ويب Full Stack .NET",
    trainingDescription:
      "مبادرة وطنية للتأهيل تجمع بين التدريب التقني في تطوير البرمجيات والعمل التطبيقي على المشاريع.",
    trainingOutcome:
      "مشروع التخرج / Bookify، نظام فل ستاك متكامل لحجز الفنادق.",
    credentialsTitle: "شهادات مختارة",
    credentialsIntro: "سجل تعلم موثق يضم 37 شهادة برنامج ودورة مكتملة.",
    credentials: [
      "DEPI — مطور ويب Full Stack .NET",
      "DEPI — مسار اللغة الإنجليزية للأعمال",
      "أساسيات Entity Framework Core",
      "مقدمة في RESTful API",
      "تأمين API باستخدام JWT والأدوار والسياسات",
      "مبادئ SOLID",
      "أساسيات قواعد البيانات وT-SQL",
    ],
    contactEyebrow: "التواصل",
    contactTitle: "لنناقش العمل الهندسي.",
    contactBody:
      "أستهدف أدوار الباك إند والفل ستاك للمبتدئين باستخدام .NET والتدريب والفرص الهندسية التي تقدر التنفيذ الدقيق والتعلم المستمر.",
    email: "البريد الإلكتروني",
    whatsapp: "واتساب",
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
          <a href="#about">{c.about}</a>
          <a href="#experience">{c.experience}</a>
          <a href="#work">{c.work}</a>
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

      <section className={styles.proofBand} aria-label={c.journeyEyebrow}>
        {c.proofPoints.map(([value, label]) => (
          <div key={label} data-reveal>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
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
        <div className={styles.aboutLeft} data-reveal>
          <p className={styles.eyebrow}>{c.aboutEyebrow}</p>
          <h2>{c.aboutTitle}</h2>
          <p>{c.aboutBody}</p>
          <p>{c.aboutBodySecondary}</p>
          <div className={styles.capabilities}>
            <h3>{c.capabilitiesTitle}</h3>
            {c.capabilities.map(([title, description], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div id="experience" className={styles.aboutRight} data-reveal>
          <article className={styles.educationCard}>
            <span className={styles.cardLabel}>{c.educationCardLabel}</span>
            <h3>{c.degree}</h3>
            <p>{c.academy}</p>
            <div className={styles.educationMeta}>
              <span>{c.graduation}</span>
              <span>{c.gpa}</span>
            </div>
            <h4>{c.courseworkTitle}</h4>
            <ul>
              {c.coursework.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </article>

          <article className={styles.trainingCard}>
            <span className={styles.cardLabel}>{c.trainingCardLabel}</span>
            <h3>{c.training}</h3>
            <strong>{c.trainingTrack}</strong>
            <p>{c.trainingDescription}</p>
            <div className={styles.trainingOutcome}>
              <span>01</span>
              <p>{c.trainingOutcome}</p>
            </div>
          </article>

          <article className={styles.credentialsPanel}>
            <div>
              <span className={styles.cardLabel}>37 / VERIFIED</span>
              <h3>{c.credentialsTitle}</h3>
              <p>{c.credentialsIntro}</p>
            </div>
            <ul>
              {c.credentials.map((credential) => (
                <li key={credential}>{credential}</li>
              ))}
            </ul>
          </article>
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
              <div className={styles.skillCardHeader}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
              </div>
              <ul>
                {items.map((item, itemIndex) => (
                  <li
                    key={item}
                    className={itemIndex < 3 ? styles.primarySkill : undefined}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className={styles.contactSection} data-reveal>
        <p className={styles.eyebrow}>{c.contactEyebrow}</p>
        <h2>{c.contactTitle}</h2>
        <p>{c.contactBody}</p>
        <div className={styles.contactLinks}>
          <a href="mailto:noureldeendev@gmail.com">{c.email}</a>
          <a href="https://wa.me/201556335858" target="_blank" rel="noreferrer">
            {c.whatsapp} ↗
          </a>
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
