import type { Locale } from "~/lib/i18n";

export type Text = Record<Locale, string>;
export type Shot = {
  src: string;
  w: number;
  h: number;
  alt: Text;
  /** Project page: what you are looking at, and what happens there. */
  cap?: Text;
  text?: Text;
  /** A silent loop that plays in place of the picture. */
  clip?: string;
};
/** What stands on the home page for a game: one picture, and a turn of it. */
export type Figure = { still: string; sheet: string; w: number; h: number };
export type Kind = "web" | "games" | "desktop";
export type Pillar = { title: Text; text: Text };
export type Project = {
  slug: string;
  kind: Kind;
  name: Text;
  /** Flat ground for the project, and the shade its shadows take. */
  ground: string;
  shade: string;
  /** Home page, a few words. */
  short: Text;
  /** Project page, one sentence. */
  line: Text;
  role: Text;
  stack: string[];
  status?: Text;
  code?: string;
  live?: string;
  trailer?: string;
  figure?: Figure;
  /** The first is the main picture; the rest are walked through in order. */
  shots: [Shot, ...Shot[]];
  /** Which shot sits over the corner of the main one on the home page. */
  side: number;
  /** Project page: what it is and who it is for, then my part in it. */
  what: Text;
  mine: Text;
  /** Project page: scannable breakdown of the real system parts. */
  pillars?: Pillar[];
  /** Introduces the working piece of this project, see components/demos. */
  demo?: { title: Text; text: Text };
};

const t = (en: string, ar: string): Text => ({ en, ar });
const same = (text: string) => t(text, text);
const shot = (
  name: string,
  w: number,
  h: number,
  alt: Text,
  cap?: Text,
  text?: Text,
): Shot => ({ src: `/work/${name}.webp`, w, h, alt, cap, text });
/** A game opens with a silent clip of itself being played. */
const gameplay = (name: string, alt: Text): Shot => ({
  ...shot(`games/${name}`, 1280, 720, alt),
  clip: `/work/games/${name}.mp4`,
});
const figure = (name: string, w: number, h: number): Figure => ({
  still: `/work/games/${name}-still.webp`,
  sheet: `/work/games/${name}-figure.webp`,
  w,
  h,
});
const gh = (repo: string) => `https://github.com/NourEldeenMahmoud/${repo}`;

/** Backend tools are drawn solid; everything else is an outline. */
const backend = new Set([
  "C#",
  ".NET 9",
  "ASP.NET Core",
  "ASP.NET Core 10",
  "ASP.NET Core MVC",
  "EF Core",
  "SQL Server",
  "PostgreSQL",
  "Redis",
  "MongoDB",
  "Hangfire",
  "Node.js",
  "Express",
  "FastAPI",
]);
export const isBackend = (tool: string) => backend.has(tool);

export const allProjects: Project[] = [
  {
    slug: "taqyeem",
    kind: "web",
    name: t("Taqyeem", "تقييم"),
    ground: "#6ba4ff",
    shade: "#4780e0",
    short: t(
      "Full exam platform for teachers, students and parents",
      "منصة اختبارات كاملة للمعلّم والطالب وولي الأمر",
    ),
    line: t(
      "Teachers create exams, students retry missed questions, parents check results and admins manage subscriptions.",
      "المعلّم يبني الاختبار، والطالب يعيد حلّ أخطائه، وولي الأمر يتابع النتائج، والإدارة تتابع الاشتراكات.",
    ),
    role: t(
      "I built the design system and the teacher and student interfaces.",
      "بنيت نظام التصميم وواجهات المعلّم والطالب.",
    ),
    stack: ["ASP.NET Core", "PostgreSQL", "Angular", "Flutter", "Playwright"],
    status: t("In development", "قيد التطوير"),
    side: 1,
    shots: [
      shot(
        "taqyeem-student",
        1440,
        900,
        t(
          "Taqyeem student dashboard with demo data",
          "لوحة الطالب في تقييم ببيانات تجريبية",
        ),
        t("Student", "لوحة الطالب"),
        t(
          "Exams and results in one place.",
          "الاختبارات والنتائج في مكان واحد.",
        ),
      ),
      shot(
        "taqyeem-bank",
        1440,
        900,
        t(
          "Taqyeem question bank with demo data",
          "بنك الأسئلة في تقييم ببيانات تجريبية",
        ),
        t("Bank", "بنك الأسئلة"),
        t(
          "The question bank keeps everything the teacher wrote, sorted in folders and tags, equations included.",
          "يحفظ بنك الأسئلة كل ما كتبه المعلم في مجلدات ووسوم، بما فيها المعادلات.",
        ),
      ),
      shot(
        "taqyeem-builder",
        1440,
        900,
        t("Creating an exam in Taqyeem", "إنشاء اختبار في تقييم"),
        t("Builder", "إنشاء اختبار"),
        t(
          "Choose the questions, the time and the number of attempts, then share a code with the class.",
          "اختر الأسئلة والوقت وعدد المحاولات، ثم شارك الرمز مع الطلاب.",
        ),
      ),
      shot(
        "taqyeem-attempt",
        1672,
        941,
        t(
          "A student answering a question in Taqyeem",
          "طالب يجيب عن سؤال في تقييم",
        ),
        t("Exam", "الاختبار"),
        t(
          "The student enters the code and answers against the clock. Nothing else is on the screen.",
          "يدخل الطالب الرمز ويجيب والوقت يمر، ولا شيء آخر على الشاشة يشتته.",
        ),
      ),
      shot(
        "taqyeem-mistakes",
        1440,
        900,
        t("Reviewing mistakes in Taqyeem", "مراجعة الأخطاء في تقييم"),
        t("Review", "مراجعة الأخطاء"),
        t(
          "Every wrong answer is kept with the right one beside it and the reason why.",
          "تُحفظ كل إجابة خاطئة وبجانبها الصحيحة وسببها.",
        ),
      ),
    ],
    what: t(
      "An exam platform for Arab teachers and their students. The teacher writes questions once, builds exams from them and shares a code. The student sits the exam and then sees every mistake explained.",
      "منصة اختبارات للمعلمين العرب وطلابهم. يكتب المعلم أسئلته مرة واحدة، ويبني منها اختبارات يشاركها برمز. يدخل الطالب الاختبار، ثم يرى كل خطأ مع شرحه.",
    ),
    mine: t(
      "I built the Angular design system and the teacher and student interfaces. My teammate leads the .NET backend.",
      "بنيت نظام التصميم وواجهات المعلّم والطالب بـAngular، وزميلي يقود الباك إند بـ‎.NET.",
    ),
    pillars: [
      {
        title: t("Four separate portals", "أربع بوابات منفصلة"),
        text: t(
          "Dedicated workspaces for teachers, students, parents and admins, each scoped to its own workflow and permissions.",
          "مساحات عمل مستقلة للمعلّم والطالب وولي الأمر والإدارة، لكل فئة مسارها وصلاحياتها.",
        ),
      },
      {
        title: t("Question bank & builder", "بنك الأسئلة وبناء الاختبار"),
        text: t(
          "Teachers organize questions with folders, tags and math equations once, then assemble timed exams shared by a class code.",
          "ينظّم المعلّم أسئلته في مجلدات ووسوم ومعادلات مرة واحدة، ثم يبني اختبارات مؤقّتة تُشارك برمز للفصل.",
        ),
      },
      {
        title: t("Mistake-driven study", "التعلّم من الأخطاء"),
        text: t(
          "Every wrong answer stays saved with the right choice and explanation so students practise what they actually missed.",
          "تُحفظ كل إجابة خاطئة مع الصحيحة وشرحها، ليتدرب الطالب على نقاط ضعفه بدل إعادة كل شيء.",
        ),
      },
      {
        title: t("Design system & E2E checks", "نظام التصميم والاختبارات"),
        text: t(
          "Custom RTL-first Angular component library shared across the web app, covered by Playwright workflows for core paths.",
          "مكتبة مكونات مخصصة بـAngular تدعم العربية أولًا، مع اختبارات Playwright تغطي المسارات الأساسية.",
        ),
      },
    ],
    demo: {
      title: t("Get it wrong. That's the point.", "أخطئ، فهذه هي الفكرة"),
      text: t(
        "A grade alone teaches nothing. Answer, and see what a student sees after the exam.",
        "الدرجة وحدها لا تعلّم. أجب، وشاهد ما يراه الطالب بعد الاختبار.",
      ),
    },
  },
  {
    slug: "balegh",
    kind: "web",
    name: t("Balegh", "بليغ"),
    ground: "#2fb58c",
    shade: "#1c9470",
    short: t("Exam prep for Saudi students", "تحضير للقدرات والتحصيلي"),
    line: t(
      "Saudi students prepare for the Qudrat and Tahsili exams here.",
      "هنا يستعد طلاب السعودية لاختبارات القدرات والتحصيلي.",
    ),
    role: t(
      "I work on the API, the Angular site and deployment in a team of two.",
      "فريق من اتنين. شغلي من الـAPI لواجهة Angular والنشر.",
    ),
    stack: [
      "ASP.NET Core 10",
      "PostgreSQL",
      "Redis",
      "Angular 20",
      "Docker",
      "AWS",
    ],
    live: "https://balegh-academy.com/",
    side: 2,
    shots: [
      shot(
        "balegh-home",
        1424,
        775,
        t(
          "Balegh home page with a student studying under a desk lamp",
          "الصفحة الرئيسية لمنصة بليغ وفيها طالب يذاكر تحت ضوء مكتبه",
        ),
        t("Home", "الرئيسية"),
        t(
          "Courses, practice quizzes and mistake review for Qudrat and Tahsili.",
          "دورات وتدريب ومراجعة أخطاء لاختبارات القدرات والتحصيلي.",
        ),
      ),
      shot(
        "balegh-courses",
        1440,
        900,
        t("Balegh course list", "قائمة الدورات في بليغ"),
        t("Pick a course", "اختر دورة"),
        t(
          "Verbal, quantitative and Tahsili courses. The student opens one and sees its lessons and quizzes.",
          "دورات في اللفظي والكمي والتحصيلي. يفتح الطالب الدورة فيجد دروسها واختباراتها.",
        ),
      ),
      shot(
        "balegh-phone",
        385,
        770,
        t("Balegh on a phone", "منصة بليغ على الهاتف"),
        t("Study anywhere", "ذاكر من أي مكان"),
        t(
          "Most students are on their phones, so every page works there too. Public pages are rendered on the server to open fast.",
          "يذاكر كثير من الطلاب من الهاتف، لذلك تعمل كل صفحة عليه. وتُجهَّز الصفحات العامة على الخادم لتفتح بسرعة.",
        ),
      ),
    ],
    what: t(
      "A live learning platform for Saudi high school students. It takes them from the lesson to the practice quiz to a review of what they got wrong, before the Qudrat and Tahsili exams.",
      "منصة تعليمية منشورة لطلاب الثانوي في السعودية. تأخذ الطالب من الدرس إلى التدريب ثم مراجعة أخطائه، استعدادًا لاختبارات القدرات والتحصيلي.",
    ),
    mine: t(
      "I build it with one teammate, across all of it: the ASP.NET Core API, the Angular site and the deployment.",
      "أبنيها مع زميل واحد، وأعمل على أجزائها كلها: الـAPI بـASP‎.NET Core وموقع Angular والنشر.",
    ),
    pillars: [
      {
        title: t("Qudrat & Tahsili tracks", "مسارات القدرات والتحصيلي"),
        text: t(
          "Verbal, quantitative and Tahsili courses that take students straight from each lesson to practice quizzes and mistake review.",
          "دورات في اللفظي والكمي والتحصيلي تنقل الطالب من الدرس مباشرة إلى التدريب ثم مراجعة أخطائه.",
        ),
      },
      {
        title: t("Resumable attempts", "استكمال المحاولات"),
        text: t(
          "The backend keeps one open attempt per student so dropped connections or closed tabs pick up on the exact same question.",
          "يحتفظ الخادم بمحاولة مفتوحة واحدة لكل طالب، فيكمل من السؤال نفسه لو انقطع الاتصال أو أُغلقت الصفحة.",
        ),
      },
      {
        title: t("Server-rendered for phones", "سريع على الهاتف بـSSR"),
        text: t(
          "Angular 20 server-side rendering with hydration makes public pages load fast on mobile, built from scratch for Arabic RTL.",
          "تُجهَّز الصفحات العامة على الخادم بـAngular 20 SSR لتفتح بسرعة على الهاتف، بتصميم عربي من البداية.",
        ),
      },
      {
        title: t("Live on AWS", "تشغيل فعلي على AWS"),
        text: t(
          "ASP.NET Core 10 API with PostgreSQL and Redis caching and rate limiting, shipped in production with Docker, Nginx and Ansible.",
          "باك إند بـASP‎.NET Core 10 مع PostgreSQL وRedis للتخزين المؤقت والحد من الطلبات، منشور على AWS بـDocker وNginx.",
        ),
      },
    ],
    demo: {
      title: t("Leave in the middle", "اخرج في المنتصف"),
      text: t(
        "Students lose connection and close tabs. The server keeps one open attempt for each student, so they continue from the same question. Try it.",
        "ينقطع الاتصال وتُغلق الصفحات. يحتفظ الخادم بمحاولة واحدة مفتوحة لكل طالب، فيكمل من السؤال نفسه. جرّبها.",
      ),
    },
  },
  {
    slug: "cinemaverse",
    kind: "web",
    name: same("CinemaVerse"),
    ground: "#5fd9e6",
    shade: "#34b3c1",
    short: t("Cinema tickets", "تذاكر سينما"),
    line: t(
      "From picking a film to scanning the ticket at the door.",
      "من اختيار الفيلم إلى مسح التذكرة عند الباب.",
    ),
    role: t(
      "I worked on seat reservations, Stripe payments and QR tickets.",
      "اشتغلت على حجز المقاعد والدفع بـStripe وتذاكر QR.",
    ),
    stack: [
      ".NET 9",
      "EF Core",
      "SQL Server",
      "Angular 21",
      "Stripe",
      "Hangfire",
    ],
    code: gh("CinemaVerse"),
    side: 2,
    shots: [
      shot(
        "cinema-home",
        1600,
        893,
        t("CinemaVerse home page", "الصفحة الرئيسية في CinemaVerse"),
        t("Home", "الرئيسية"),
        t(
          "Featured films and quick access to showtimes and ticket booking.",
          "الأفلام المعروضة الآن مع وصول سريع للمواعيد وحجز التذاكر.",
        ),
      ),
      shot(
        "cinema-catalog",
        1571,
        1080,
        t("CinemaVerse films now showing", "الأفلام المعروضة في CinemaVerse"),
        t("Pick a film", "اختر الفيلم"),
        t(
          "What is showing now, with its branches and times.",
          "الأفلام المعروضة الآن بفروعها ومواعيدها.",
        ),
      ),
      shot(
        "cinema-seats",
        1600,
        912,
        t("CinemaVerse seat selection", "اختيار المقاعد في CinemaVerse"),
        t("Pick a seat", "اختر المقعد"),
        t(
          "A live map of the hall. Choosing a seat holds it until you pay.",
          "خريطة للقاعة. اختيارك للمقعد يحجزه لك حتى تدفع.",
        ),
      ),
      shot(
        "cinema-showtimes",
        1600,
        907,
        t(
          "CinemaVerse showtime management",
          "إدارة مواعيد العرض في CinemaVerse",
        ),
        t("The cinema's side", "جانب السينما"),
        t(
          "Admins set branches, halls, seat layouts, films and showtimes.",
          "تضبط الإدارة الفروع والقاعات وتوزيع المقاعد والأفلام والمواعيد.",
        ),
      ),
    ],
    what: t(
      "A full cinema booking system. The customer picks a film, a seat and pays, then gets a QR ticket by email. Staff scan it at the door, and admins run branches, halls and showtimes.",
      "نظام كامل لحجز السينما. يختار العميل الفيلم والمقعد ويدفع، فتصله تذكرة QR بالبريد. يمسحها الموظف عند الباب، وتدير الإدارة الفروع والقاعات والمواعيد.",
    ),
    mine: t(
      "I shared the backend with another developer and focused on seat reservations, Stripe payments and QR tickets.",
      "شاركت زميلي في الباك إند وركّزت على حجز المقاعد والدفع بـStripe وتذاكر QR.",
    ),
    pillars: [
      {
        title: t("Timed seat holds", "حجز مقاعد مؤقّت"),
        text: t(
          "Selecting seats locks them for 15 minutes on the hall map; a Hangfire job checks every minute and releases unpaid holds.",
          "اختيار المقعد يحجزه 15 دقيقة على خريطة القاعة، ومهمة Hangfire تفحص كل دقيقة وتعيد المقاعد غير المدفوعة.",
        ),
      },
      {
        title: t("Stripe & QR tickets", "الدفع وتذاكر QR"),
        text: t(
          "Stripe checkout confirms the booking, emails a unique QR ticket, and door staff scan it to validate entry.",
          "الدفع عبر Stripe يؤكد الحجز ويرسل تذكرة QR بالبريد، يمسحها الموظف عند الباب للتحقق من الدخول.",
        ),
      },
      {
        title: t("Cinema operations", "إدارة السينما والفروع"),
        text: t(
          "Admins configure branches, halls, custom seat layouts, films, showtimes, bookings and refunds from one workspace.",
          "تدير الإدارة الفروع والقاعات وتوزيع المقاعد والأفلام ومواعيد العرض والحجوزات من لوحة واحدة.",
        ),
      },
      {
        title: t("Role-based .NET API", "باك إند بالصلاحيات"),
        text: t(
          "ASP.NET Core 9 and EF Core over SQL Server separating customer booking flows, ticket scanning staff and admin controls.",
          "باك إند بـ‎.NET 9 وEF Core على SQL Server يفصل صلاحيات العميل وموظف التذاكر والإدارة.",
        ),
      },
    ],
    demo: {
      title: t("Pick a seat and don't pay", "اختر مقعدًا ولا تدفع"),
      text: t(
        "An unpaid booking holds its seats for 15 minutes. A background job checks every minute and gives them back. Here it takes five seconds.",
        "يحتفظ الحجز غير المدفوع بمقاعده 15 دقيقة. وتفحص مهمة في الخلفية كل دقيقة لتعيدها إلى البيع. هنا تكفي خمس ثوانٍ.",
      ),
    },
  },
  {
    slug: "bookify",
    kind: "web",
    name: same("Bookify"),
    ground: "#ff9c8c",
    shade: "#e47361",
    short: t("Hotel booking", "حجز فنادق"),
    line: t(
      "Find a free room, pay for it, and let the hotel run it all.",
      "ابحث عن غرفة متاحة وادفع، والفندق يدير الباقي.",
    ),
    role: t("Backend and team lead, team of six", "باك إند وقائد فريق من ستة"),
    stack: [
      ".NET 9",
      "ASP.NET Core MVC",
      "EF Core",
      "SQL Server",
      "Stripe",
      "SendGrid",
    ],
    code: gh("Bookify"),
    side: 3,
    shots: [
      shot(
        "bookify-home",
        1600,
        832,
        t(
          "Bookify home page with room search",
          "الصفحة الرئيسية في Bookify مع البحث عن غرفة",
        ),
        t("Home", "الرئيسية"),
        t(
          "Search available rooms by check-in dates and guests right from the landing page.",
          "ابحث عن الغرف المتاحة بالتاريخ وعدد النزلاء مباشرة من الرئيسية.",
        ),
      ),
      shot(
        "bookify-rooms",
        1600,
        828,
        t("Bookify rooms page", "صفحة الغرف في Bookify"),
        t("Choose a room", "اختر غرفة"),
        t(
          "Search by date, type, price and guests. Only rooms that are really free show up.",
          "ابحث بالتاريخ والنوع والسعر وعدد النزلاء، ولا تظهر إلا الغرف المتاحة فعلًا.",
        ),
      ),
      shot(
        "bookify-paid",
        1600,
        829,
        t("Bookify payment confirmation", "تأكيد الدفع في Bookify"),
        t("Pay", "ادفع"),
        t(
          "Stripe takes the payment, the booking is confirmed, and an email goes out.",
          "يتم الدفع عبر Stripe، ثم يتأكد الحجز وتصل رسالة بالبريد.",
        ),
      ),
      shot(
        "bookify-dashboard",
        1600,
        830,
        t("Bookify admin dashboard", "لوحة إدارة Bookify"),
        t("The hotel's side", "جانب الفندق"),
        t(
          "Rooms, bookings, refunds and users in one place. What each person sees depends on their role.",
          "الغرف والحجوزات والاسترداد والمستخدمون في مكان واحد، ويرى كل شخص ما تسمح به صلاحيته.",
        ),
      ),
    ],
    what: t(
      "A hotel booking site and the system behind it. Guests search for a free room and pay online. The hotel manages rooms, bookings and refunds from one dashboard.",
      "موقع لحجز الفنادق والنظام الذي يديره. يبحث النزيل عن غرفة متاحة ويدفع إلكترونيًا، ويدير الفندق الغرف والحجوزات والاسترداد من لوحة واحدة.",
    ),
    mine: t(
      "I led a team of six and owned the backend: bookings, Stripe payments, accounts and security.",
      "قدت فريقًا من ستة أشخاص وتوليت الباك إند: الحجوزات والدفع عبر Stripe والحسابات والأمان.",
    ),
    pillars: [
      {
        title: t("Real availability search", "بحث بالتوافر الحقيقي"),
        text: t(
          "Guests filter by dates, room type, price and capacity; rooms with overlapping reservations are filtered out automatically.",
          "يبحث النزيل بالتاريخ والنوع والسعر وعدد الأفراد، وتُستبعد الغرف المحجوزة تلقائيًا قبل العرض.",
        ),
      },
      {
        title: t("No double bookings", "منع الحجز المزدوج"),
        text: t(
          "Optimistic concurrency checks reject conflicting bookings when two guests try to reserve the same room at once.",
          "فحص التزامن على سجل الغرفة يرفض الحجز المتعارض لو حاول نزيلان حجز الغرفة نفسها معًا.",
        ),
      },
      {
        title: t("Stripe & email flow", "الدفع والتأكيد الفوري"),
        text: t(
          "Stripe handles online payment, confirms the reservation state and triggers automated booking emails via SendGrid.",
          "يتولى Stripe الدفع الإلكتروني، ثم يتأكد الحجز وتُرسل رسالة تأكيد بالبريد تلقائيًا عبر SendGrid.",
        ),
      },
      {
        title: t("Role-scoped dashboard", "لوحة إدارة بالصلاحيات"),
        text: t(
          "One MVC admin workspace for rooms, room types, reservations, refunds and user management with role-based access.",
          "لوحة واحدة لإدارة الغرف وأنواعها والحجوزات والاسترداد وحسابات المستخدمين حسب صلاحية كل دور.",
        ),
      },
    ],
    demo: {
      title: t("Two guests want room 204", "نزيلان يريدان الغرفة 204"),
      text: t(
        "Every record carries a version number. The first booking changes it, so the second one arrives with an old number and is refused. Press the button.",
        "لكل سجل رقم إصدار. يغيّره الحجز الأول، فيصل الثاني برقم قديم ويُرفض. اضغط الزر.",
      ),
    },
  },
  {
    slug: "buildsense",
    kind: "web",
    name: same("BuildSense"),
    ground: "#c9ef3f",
    shade: "#a2c71c",
    short: t("PC parts that fit together", "قطع كمبيوتر متوافقة"),
    line: t(
      "PC parts from Egyptian stores, checked for fit before you pay.",
      "قطع الكمبيوتر من المتاجر المصرية، مع فحص توافقها قبل الدفع.",
    ),
    role: t(
      "I built the store data collector, API and interface.",
      "بنيت أداة جمع الأسعار والـAPI والواجهة بنفسي.",
    ),
    stack: ["Angular 19", "Node.js", "Express", "MongoDB", "Nx"],
    code: gh("BuildSense"),
    live: "https://buildsense.pages.dev/",
    side: 2,
    shots: [
      shot(
        "build-home",
        1600,
        730,
        t("BuildSense home page", "الصفحة الرئيسية في BuildSense"),
        t("Home", "الرئيسية"),
        t(
          "One catalog joining PC parts from Egyptian stores with compatibility checks.",
          "كتالوج واحد يجمع قطع الكمبيوتر من المتاجر المصرية مع فحص التوافق.",
        ),
      ),
      shot(
        "build-catalog",
        1600,
        769,
        t("BuildSense catalogue", "كتالوج BuildSense"),
        t("Compare stores", "قارن المتاجر"),
        t(
          "Offers for the same part, side by side. They are joined only when the exact model matches.",
          "عروض القطعة نفسها جنبًا إلى جنب، ولا تُجمع إلا إذا تطابق الموديل تمامًا.",
        ),
      ),
      shot(
        "build-phone",
        540,
        935,
        t("BuildSense PC builder on a phone", "أداة تجميع الجهاز على الهاتف"),
        t("Build it", "جمّع جهازك"),
        t(
          "Eight slots to fill. Each choice is checked against the others, with the reason written out.",
          "ثمانية أماكن تملؤها. يُفحص كل اختيار مع البقية، ومعه السبب مكتوبًا.",
        ),
      ),
      shot(
        "build-plan",
        1600,
        994,
        t("BuildSense purchase plan", "خطة الشراء في BuildSense"),
        t("Buy it", "اشترِ"),
        t(
          "The finished build becomes a shopping list for each store, with the total.",
          "تتحول التجميعة إلى قائمة شراء لكل متجر مع الإجمالي.",
        ),
      ),
    ],
    what: t(
      "A site for anyone building a PC in Egypt. It gathers the same part from different stores, checks that the parts fit each other, and turns the build into a shopping list.",
      "موقع لمن يريد تجميع كمبيوتر في مصر. يجمع عروض القطعة نفسها من متاجر مختلفة، ويتأكد أن القطع مناسبة لبعضها، ثم يحول التجميعة إلى قائمة شراء.",
    ),
    mine: t(
      "All of it: the design, the Angular site, the Node.js API and the worker that reads the stores.",
      "كل شيء: التصميم وموقع Angular والـAPI بـNode.js والعامل الذي يقرأ بيانات المتاجر.",
    ),
    pillars: [
      {
        title: t("Multi-store pipeline", "جمع بيانات المتاجر"),
        text: t(
          "Dedicated adapters pull listings and prices from four Egyptian PC stores and normalize specs into one catalog.",
          "محوّلات مستقلة تجمع القطع والأسعار من أربعة متاجر مصرية وتوحّد مواصفاتها في كتالوج واحد.",
        ),
      },
      {
        title: t("Strict model matching", "مطابقة دقيقة للموديل"),
        text: t(
          "Offers from different stores are joined side by side only when the exact hardware model matches.",
          "لا تُجمع عروض المتاجر جنبًا إلى جنب تحت منتج واحد إلا عند تطابق الموديل تمامًا.",
        ),
      },
      {
        title: t("Honest fit engine", "محرك توافق صريح"),
        text: t(
          "Checks eight build slots against physical and power rules, and flags missing store specs instead of guessing.",
          "يفحص ثمانية مكونات معًا وفق قواعد التوافق والطاقة، ويخبرك بوضوح حين يخفي المتجر مقاسًا بدل التخمين.",
        ),
      },
      {
        title: t("Store-by-store plan", "خطة شراء جاهزة"),
        text: t(
          "Turns the finished build into a clean shopping list grouped by retailer with per-store and total prices.",
          "يحول التجميعة النهائية إلى قائمة شراء مرتّبة حسب كل متجر مع الإجمالي الكلي.",
        ),
      },
    ],
    demo: {
      title: t("Will the card fit the case?", "هل يدخل الكارت في الكيس؟"),
      text: t(
        "One of the rules the site checks. And when a store hides the size, it says so instead of guessing. Choose a card.",
        "واحدة من القواعد التي يفحصها الموقع. وإذا أخفى المتجر المقاس قال ذلك ولم يخمّن. اختر كارتًا.",
      ),
    },
  },
  {
    slug: "reboot",
    kind: "games",
    name: same("REBOOT"),
    ground: "#ff8a3d",
    shade: "#dd661b",
    short: t("Rebuild a city with code", "أعد بناء مدينة بالكود"),
    line: t(
      "A city you rebuild by writing code, in English or Arabic.",
      "مدينة تعيد بناءها بكتابة الكود، بالعربية أو بالإنجليزية.",
    ),
    role: t(
      "Game and Arabic editor, hackathon team",
      "اللعبة والمحرر العربي، فريق هاكاثون",
    ),
    figure: figure("reboot", 420, 378),
    stack: [
      "React",
      "Three.js",
      "CodeMirror",
      "FastAPI",
      "LangGraph",
      "Cloudflare Workers",
    ],
    code: gh("Reboot"),
    live: "https://reboot-game.3mora-tech.workers.dev/play",
    side: 2,
    shots: [
      gameplay(
        "reboot",
        t("Placing a new building in REBOOT", "وضع مبنى جديد في لعبة REBOOT"),
      ),
      shot(
        "reboot-blocks",
        1440,
        900,
        t(
          "A delivery route in REBOOT built with blocks",
          "مسار توصيل في REBOOT مبني بالبلوكات",
        ),
        t("Start with blocks", "ابدأ بالبلوكات"),
        t(
          "The first chapters use cards and blocks, so a beginner learns the idea before the typing.",
          "تبدأ الفصول الأولى بالبطاقات والبلوكات، فيفهم المبتدئ الفكرة قبل الكتابة.",
        ),
      ),
      shot(
        "reboot-arabic",
        1440,
        900,
        t(
          "REBOOT's editor running a loop written in Arabic",
          "محرر REBOOT وفيه حلقة تكرار مكتوبة بالعربية",
        ),
        t("Write Arabic code", "اكتب كودًا عربيًا"),
        t(
          "Then the blocks become text. The editor runs right to left and suggests a fix for a misspelled command.",
          "ثم تصبح البلوكات نصًا. يعمل المحرر من اليمين إلى اليسار ويقترح تصحيح الأوامر.",
        ),
      ),
      shot(
        "reboot-city",
        1440,
        900,
        t(
          "A rebuilt settlement in REBOOT, seen from above",
          "مدينة أعيد بناؤها في REBOOT من الأعلى",
        ),
        t("The city comes back", "تعود المدينة"),
        t(
          "Every program that works moves something real: a cart, a farm, a power line.",
          "كل برنامج صحيح يحرك شيئًا أمامك: عربة أو مزرعة أو خط كهرباء.",
        ),
      ),
    ],
    what: t(
      "A 3D game that teaches programming. You start with a ruined city and rebuild it by writing small programs for carts and machines, in English or in Egyptian Arabic.",
      "لعبة ثلاثية الأبعاد تعلّم البرمجة. تبدأ بمدينة مدمرة وتعيد بناءها ببرامج صغيرة تكتبها للعربات والآلات، بالإنجليزية أو بالعامية المصرية.",
    ),
    mine: t(
      "The game itself, the Arabic programming mode, the progress journal and the landing page. My teammates led the AI tutor. We built it for the AI Summit 2026 hackathon.",
      "اللعبة نفسها ووضع البرمجة بالعربية وسجل التقدم وصفحة الهبوط. وقاد زملائي المعلم الذكي. بنيناها لهاكاثون AI Summit 2026.",
    ),
    demo: {
      title: t("Run it in Arabic", "شغّله بالعربي"),
      text: t(
        "The same program from the game, in both languages. Switch the language and the cart does exactly the same thing.",
        "البرنامج نفسه من داخل اللعبة، باللغتين. غيّر اللغة وستفعل العربة الشيء نفسه.",
      ),
    },
  },
  {
    slug: "how-to-train-your-ai",
    kind: "games",
    name: same("How To Train Your AI"),
    ground: "#6fd3c4",
    shade: "#45ab9c",
    short: t("Teach a broken robot", "درّب روبوتًا معطلًا"),
    line: t(
      "You lose your job to AI, then inherit a half-built robot.",
      "تفقد عملك بسبب الذكاء الاصطناعي، ثم ترث روبوتًا لم يكتمل.",
    ),
    role: t("I led the team, university project", "قدت الفريق، مشروع جامعي"),
    figure: figure("train", 420, 322),
    stack: ["Unity 6", "C#", "Cinemachine"],
    code: gh("HowToTrainYourAI-Game"),
    trailer: "https://youtu.be/bdoZxAmPt6U",
    side: 1,
    shots: [
      gameplay(
        "train",
        t("How To Train Your AI gameplay", "مشهد من لعبة How To Train Your AI"),
      ),
      shot(
        "games/train-story",
        1280,
        712,
        t("A letter from the grandfather", "رسالة من الجد"),
        t("Find the letter", "اعثر على الرسالة"),
        t(
          "The story is told through messages your grandfather left around the house.",
          "تُروى القصة عبر رسائل تركها جدك في البيت.",
        ),
      ),
      shot(
        "games/train-1",
        1280,
        720,
        t("Steering the drifting robot", "توجيه الروبوت المنحرف"),
        t("Steady the robot", "ثبّت الروبوت"),
        t(
          "It drifts, its camera slips and its speed wobbles. Your score here becomes how often it fails for the rest of the game.",
          "ينحرف وتميل كاميرته وتهتز سرعته. ونتيجتك هنا تحدد كم مرة سيتعطل في بقية اللعبة.",
        ),
      ),
      shot(
        "games/train-2",
        1280,
        720,
        t("The energy grid puzzle", "لغز الطاقة"),
        t("Spend energy wisely", "وفّر الطاقة"),
        t(
          "Every tile costs energy. Your path is compared with the best one, found by A* search.",
          "كل بلاطة تستهلك طاقة. ويُقارن مسارك بأفضل مسار تجده خوارزمية A*‎.",
        ),
      ),
      shot(
        "games/train-3",
        1280,
        720,
        t("The lab puzzle seen from above", "لغز المختبر من الأعلى"),
        t("Put the lab in order", "رتّب المختبر"),
        t(
          "Push each device to its place. If you block yourself in, the game notices and resets the task.",
          "ادفع كل جهاز إلى مكانه. وإذا حبست نفسك لاحظت اللعبة ذلك وأعادت المهمة.",
        ),
      ),
    ],
    what: t(
      "A first-person story game. Your grandfather left you an old house and an unfinished robot. You train it through three mini-games, and how well you do decides how it behaves later.",
      "لعبة قصصية من منظور الشخص الأول. ترك لك جدك بيتًا قديمًا وروبوتًا لم يكتمل. تدربه عبر ثلاث ألعاب مصغرة، ومستواك فيها يحدد سلوكه بعد ذلك.",
    ),
    mine: t(
      "I led the team and wrote the core systems, the robot's logic and the first mini-game. My teammates built the other two.",
      "قدت الفريق وكتبت الأنظمة الأساسية ومنطق الروبوت واللعبة المصغرة الأولى. وبنى زملائي اللعبتين الأخريين.",
    ),
  },
  {
    slug: "galaxy-strike",
    kind: "games",
    name: same("Galaxy Strike"),
    ground: "#c6b3ff",
    shade: "#a289ed",
    short: t("Space shooter", "معركة في الفضاء"),
    line: t(
      "Fly through a canyon and shoot down the enemy fleet.",
      "حلّق داخل الوادي وأسقط أسطول الأعداء.",
    ),
    role: t("Solo, while learning Unity", "وحدي، أثناء تعلم Unity"),
    figure: figure("galaxy", 320, 294),
    stack: ["Unity", "C#", "Timeline"],
    code: gh("Unity-Projects"),
    side: 1,
    shots: [
      gameplay(
        "galaxy",
        t("Galaxy Strike gameplay", "مشهد من لعبة Galaxy Strike"),
      ),
      shot(
        "games/galaxy-1",
        1280,
        720,
        t("Hitting an enemy ship", "إصابة سفينة معادية"),
        t("Aim and fire", "صوّب وأطلق"),
        t(
          "The lasers turn toward the crosshair in 3D space. Each enemy takes four hits.",
          "يتجه الليزر نحو علامة التصويب في الفضاء ثلاثي الأبعاد. وتسقط كل سفينة بأربع إصابات.",
        ),
      ),
      shot(
        "games/galaxy-2",
        1280,
        720,
        t("Radio dialogue during the flight", "حوار أثناء الطيران"),
        t("A voice on the radio", "صوت على اللاسلكي"),
        t(
          "Dialogue is timed to the flight, so the story moves while your hands are busy.",
          "يتزامن الحوار مع الطيران، فتتقدم القصة ويداك مشغولتان.",
        ),
      ),
    ],
    what: t(
      "A 3D rail shooter. The ship flies along a set path through the canyon while you dodge and aim with the mouse.",
      "لعبة إطلاق نار ثلاثية الأبعاد. تطير السفينة في مسار مرسوم داخل الوادي، وأنت تتفادى وتصوّب بالماوس.",
    ),
    mine: t(
      "I wrote the flight, aiming, damage and score. I built it to learn how movement can feel good.",
      "كتبت الطيران والتصويب والإصابات والنقاط. بنيتها لأتعلم كيف تصبح الحركة ممتعة.",
    ),
  },
  {
    slug: "royal-run",
    kind: "games",
    name: same("Royal Run"),
    ground: "#ffd23f",
    shade: "#eda900",
    short: t("Endless runner", "جري لا ينتهي"),
    line: t(
      "A king, an endless bridge and a clock running out.",
      "ملك وجسر بلا نهاية ووقت ينفد.",
    ),
    role: t("Solo, while learning Unity", "وحدي، أثناء تعلم Unity"),
    figure: figure("royal", 320, 230),
    stack: ["Unity", "C#", "Cinemachine"],
    code: gh("Unity-Projects"),
    side: 1,
    shots: [
      gameplay("royal", t("Royal Run gameplay", "مشهد من لعبة Royal Run")),
      shot(
        "games/royal-1",
        1280,
        722,
        t("A boulder rolling toward the king", "صخرة تتدحرج نحو الملك"),
        t("The bridge builds itself", "الجسر يبني نفسه"),
        t(
          "Pieces are added ahead and removed behind. An apple speeds you up; a hit slows you down.",
          "تُضاف القطع أمامك وتُحذف خلفك. التفاحة تسرّعك والاصطدام يبطئك.",
        ),
      ),
      shot(
        "games/royal-2",
        1280,
        720,
        t("A checkpoint gate on the bridge", "بوابة على الجسر"),
        t("Every gate costs you", "لكل بوابة ثمن"),
        t(
          "A gate gives five more seconds, but obstacles start falling faster.",
          "تمنحك البوابة خمس ثوانٍ، لكن العقبات تسقط بعدها أسرع.",
        ),
      ),
    ],
    what: t(
      "An endless runner against the clock. Dodge what falls on the bridge, collect coins and reach the next gate for a few more seconds.",
      "لعبة جري ضد الوقت. تفادَ ما يسقط على الجسر، واجمع العملات، وابلغ البوابة التالية لتكسب ثواني إضافية.",
    ),
    mine: t(
      "I wrote the level generator, the pickups and the difficulty. There is no built level: the bridge is made while you run.",
      "كتبت مولّد المراحل والعناصر والصعوبة. لا توجد مرحلة جاهزة، فالجسر يُبنى وأنت تجري.",
    ),
  },
  {
    slug: "sharp-shooter",
    kind: "games",
    name: same("Sharp Shooter"),
    ground: "#ff8370",
    shade: "#e2594a",
    short: t("First-person shooter", "تصويب من منظور أول"),
    line: t(
      "Clear every robot in the building before they clear you.",
      "أسقط كل الروبوتات في المبنى قبل أن تسقطك.",
    ),
    role: t("Solo, while learning Unity", "وحدي، أثناء تعلم Unity"),
    figure: figure("sharp", 320, 242),
    stack: ["Unity", "C#", "NavMesh"],
    code: gh("Unity-Projects"),
    side: 1,
    shots: [
      gameplay(
        "sharp",
        t("Sharp Shooter gameplay", "مشهد من لعبة Sharp Shooter"),
      ),
      shot(
        "games/sharp-1",
        1280,
        718,
        t("Aiming at a flying robot", "التصويب نحو روبوت"),
        t("They find their own way", "يعرفون الطريق إليك"),
        t(
          "Robots path through the building to reach you, then explode.",
          "تجد الروبوتات طريقها إليك داخل المبنى، ثم تنفجر.",
        ),
      ),
      shot(
        "games/sharp-2",
        1280,
        718,
        t("The win screen", "شاشة الفوز"),
        t("Down to zero", "حتى الصفر"),
        t(
          "Stopping the gates matters as much as shooting the robots.",
          "إيقاف البوابات مهم مثل إسقاط الروبوتات.",
        ),
      ),
    ],
    what: t(
      "A first-person shooter. Gates keep releasing robots that hunt you down, turrets cover the halls, and you win when none are left.",
      "لعبة تصويب من منظور الشخص الأول. تطلق البوابات روبوتات تطاردك، وتحرس الأبراج الممرات، وتفوز حين لا يبقى أحد.",
    ),
    mine: t(
      "I wrote the weapons, enemies, health and win condition. Each weapon is a data file, so adding one needs no new code.",
      "كتبت الأسلحة والأعداء والصحة وشرط الفوز. كل سلاح ملف بيانات، فإضافة سلاح جديد لا تحتاج إلى كود.",
    ),
  },
  {
    slug: "rocket-boost",
    kind: "games",
    name: same("Rocket Boost"),
    ground: "#8fd05f",
    shade: "#69a93b",
    short: t("Physics flight", "طيران بالفيزياء"),
    line: t(
      "Land the rocket without touching anything on the way.",
      "أنزل الصاروخ دون أن يلمس شيئًا في الطريق.",
    ),
    role: t("Solo, while learning Unity", "وحدي، أثناء تعلم Unity"),
    figure: figure("rocket", 320, 250),
    stack: ["Unity", "C#", "Rigidbody"],
    code: gh("Unity-Projects"),
    side: 1,
    shots: [
      gameplay(
        "rocket",
        t("Rocket Boost gameplay", "مشهد من لعبة Rocket Boost"),
      ),
      shot(
        "games/rocket-1",
        1280,
        714,
        t("The rocket on a landing pad", "الصاروخ على منصة"),
        t("Thrust and turn", "ادفع ودُر"),
        t(
          "The engine pushes, gravity pulls, and the rocket keeps the speed you gave it.",
          "المحرك يدفع والجاذبية تشد، ويحتفظ الصاروخ بالسرعة التي أعطيته.",
        ),
      ),
      shot(
        "games/rocket-2",
        1280,
        720,
        t("The rocket breaking apart", "الصاروخ يتحطم"),
        t("One touch ends it", "لمسة واحدة تنهيها"),
        t(
          "Anything that isn't a pad breaks the rocket, and the level starts again.",
          "أي شيء غير المنصة يحطم الصاروخ، وتبدأ المرحلة من جديد.",
        ),
      ),
    ],
    what: t(
      "A small flight game with two controls: thrust and turn. Lift off from one pad, get past the machinery and land on the next.",
      "لعبة طيران صغيرة بزرين: الدفع والدوران. أقلع من منصة، واعبر بين الآلات، واهبط على التالية.",
    ),
    mine: t(
      "I wrote the flight, collisions and level flow. It was my first lesson in letting physics do the work.",
      "كتبت الطيران والاصطدام والانتقال بين المراحل. كانت أول درس لي في ترك الفيزياء تعمل.",
    ),
  },
  {
    slug: "blood-bank-desktop",
    kind: "desktop",
    name: t("Blood Bank", "بنك الدم"),
    ground: "#ff9c8c",
    shade: "#e47361",
    short: t("Donations and matching", "تبرعات ومطابقة"),
    line: t(
      "Follows every bag of blood from the donor to the patient.",
      "يتتبع كل كيس دم من المتبرع إلى المريض.",
    ),
    role: t("I wrote most of it, team of two", "كتبت معظمه، فريق من اثنين"),
    stack: ["C#", ".NET Framework", "WinForms", "SQL Server"],
    code: gh("BBMS"),
    side: 1,
    shots: [
      shot(
        "blood-dashboard",
        1600,
        872,
        t(
          "Blood bank dashboard with personal data hidden",
          "لوحة بنك الدم مع إخفاء البيانات الشخصية",
        ),
      ),
      shot(
        "blood-match",
        1600,
        868,
        t("Searching for a matching blood unit", "البحث عن وحدة دم مطابقة"),
        t("Find a match", "ابحث عن وحدة مطابقة"),
        t(
          "The system searches the stock for a unit that suits the patient.",
          "يبحث النظام في المخزون عن وحدة تناسب المريض.",
        ),
      ),
    ],
    what: t(
      "A desktop system for a blood bank. It records donors, tests, stock and transfusions, warns when stock runs low, and finds a suitable unit for a patient.",
      "نظام مكتبي لبنك دم. يسجل المتبرعين والفحوص والمخزون وعمليات النقل، وينبه عند النقص، ويجد الوحدة المناسبة للمريض.",
    ),
    mine: t(
      "I wrote most of it, with one teammate, as a university project.",
      "كتبت معظمه مع زميل واحد، وكان مشروعًا جامعيًا.",
    ),
    demo: {
      title: t("Is this bag safe to give?", "هل يصلح هذا الكيس؟"),
      text: t(
        "The right type is not enough. Four conditions are checked together, and no screen can skip one. Turn them on.",
        "الفصيلة وحدها لا تكفي. تُفحص أربعة شروط معًا، ولا تستطيع أي شاشة تخطي واحد منها. فعّلها.",
      ),
    },
  },
  {
    slug: "dvld",
    kind: "desktop",
    name: same("DVLD"),
    ground: "#6ba4ff",
    shade: "#4780e0",
    short: t("Driving licences", "رخص القيادة"),
    line: t(
      "Runs a driving licence office, rules included.",
      "يدير مكتب رخص القيادة بكل قواعده.",
    ),
    role: t("Solo", "مشروع فردي"),
    stack: ["C#", "WinForms", "ADO.NET", "SQL Server"],
    code: gh("DVLD"),
    side: 1,
    shots: [
      shot(
        "dvld-main",
        1600,
        901,
        t("DVLD main window", "النافذة الرئيسية لنظام DVLD"),
      ),
      shot(
        "dvld-new",
        1600,
        899,
        t("New licence application in DVLD", "طلب رخصة جديدة في DVLD"),
        t("Apply for a licence", "قدّم طلب رخصة"),
        t(
          "The clerk picks the person and the class. Age, earlier licences and fees are checked before anything is saved.",
          "يختار الموظف الشخص والفئة، ويُفحص العمر والرخص السابقة والرسوم قبل الحفظ.",
        ),
      ),
    ],
    what: t(
      "A desktop system for a driving licence office. It handles the whole path: application, tests, issuing, renewal, international permits and detained licences.",
      "نظام مكتبي لإدارة رخص القيادة. يغطي المسار كله: الطلب والاختبارات والإصدار والتجديد والرخص الدولية والرخص المحجوزة.",
    ),
    mine: t(
      "I built it alone. This is where I learned to keep the rules in their own layer, away from the screens and the SQL.",
      "بنيته وحدي. وفيه تعلمت أن أضع القواعد في طبقة مستقلة، بعيدًا عن الشاشات وعن SQL.",
    ),
    demo: {
      title: t("Try to skip the vision test", "حاول أن تتخطى اختبار النظر"),
      text: t(
        "The order is fixed. Each test opens only when the one before it is passed, whichever window you come from.",
        "الترتيب ثابت. لا يُفتح أي اختبار قبل اجتياز ما سبقه، من أي نافذة دخلت.",
      ),
    },
  },
];

export const ofKind = (kind: Kind) =>
  allProjects.filter((project) => project.kind === kind);
export const findProject = (slug: string) =>
  allProjects.find((project) => project.slug === slug);
