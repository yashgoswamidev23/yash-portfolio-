"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Play,
  Sparkles,
  X
} from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode
} from "react";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" }
];

const projects = [
  {
    no: "01",
    name: "Speedoloan",
    tagline: "Fintech Mobile Loan App · Ramchandra Finance",
    description:
      "End-to-end digital lending mobile application built for Ramchandra Leasing & Finance Limited, featuring digital e-KYC integration via Digio, Razorpay & Paymate payments, and real-time loan progress tracking.",
    tech: ["Flutter", "Digio E-KYC", "Razorpay", "REST APIs"],
    link: "https://play.google.com/store/apps/details?id=com.speedoloan.speedoloan",
    metric: "Production fintech application",
    category: "company",
    flagship: true
  },
  {
    no: "02",
    name: "GetStake",
    tagline: "Real-estate investment platform",
    description:
      "A portfolio-grade real estate investing app with onboarding, KYC, dashboards and investment workflows. Built and shipped to the Play Store.",
    tech: ["Flutter", "Firebase", "REST APIs"],
    link: "https://play.google.com/store/apps/details?id=com.stake.investments.money.investor&hl=en_IN",
    metric: "Crore-grade portfolio UI",
    category: "company",
    flagship: true
  },
  {
    no: "03",
    name: "ZAPai",
    tagline: "Gamified learning & speech AI",
    description:
      "An AI-powered edutech app featuring speech recognition workflows, interactive gamified learning, reward animations, and highly engaging user loops.",
    tech: ["Flutter", "Speech APIs", "REST APIs"],
    link: "https://play.google.com/store/apps/details?id=com.talkyplay.zapai",
    metric: "Speech recognition edutech app",
    category: "company"
  },
  {
    no: "04",
    name: "ZoomTod",
    tagline: "Real-time audio conferencing",
    description:
      "Low-latency audio rooms with microphone optimization and live presence — a tuned-from-scratch communication stack for India.",
    tech: ["Flutter", "Audio APIs", "Firebase"],
    link: "https://play.google.com/store/apps/details?id=com.zoomtod.dhs&hl=en_IN",
    metric: "Sub-second audio handshake",
    category: "company"
  },
  {
    no: "05",
    name: "ValueLink CRM",
    tagline: "Hospital management & CRM (Freelance)",
    description:
      "Re-platformed a hospital management web CRM into a native-feeling Flutter mobile application with clinical workflows, push notifications, and real-time offline syncing.",
    tech: ["Flutter", "Firebase", "Push Notifications", "REST APIs"],
    link: "#",
    metric: "Web ➜ Mobile re-architecture",
    category: "freelance"
  },
  {
    no: "06",
    name: "GV Ride",
    tagline: "On-demand ride booking (Freelance)",
    description:
      "Migrated a legacy ride-booking and transport coordination mobile application to the latest Flutter SDK, modernized custom packages, and improved location-tracking performance.",
    tech: ["Flutter", "Custom Packages", "Google Maps API"],
    link: "https://play.google.com/store/apps/details?id=com.jobtepi.app&pcampaignid=web_share",
    metric: "Full SDK + package migration",
    category: "freelance"
  },
  {
    no: "07",
    name: "Hajjeri",
    tagline: "Attendance & salary monitoring app",
    description:
      "A utility application for employees and businesses to track daily attendance, monitor salary calculations, manage cash advances, and generate detailed monthly PDF reports.",
    tech: ["Flutter", "Dart", "Local DB (Hive)", "PDF Gen"],
    link: "https://www.amazon.com/gp/product/B0D93P946K",
    metric: "Offline-first attendance app",
    category: "personal"
  },
  {
    no: "08",
    name: "Arrowverse",
    tagline: "Immersive mobile game",
    description:
      "A dynamic, action-packed 2D arcade shooter game built using Flutter and the Flame engine, featuring custom sprites, particle systems, and localized storage for high scores.",
    tech: ["Flutter", "Flame Engine", "Canvas API"],
    link: "#",
    metric: "High-performance 60 FPS game",
    category: "personal",
    privacyPolicyLink: "/arrowverse-privacy-policy"
  }
];

const experience = [
  {
    no: "01",
    company: "Ramchandra Leasing & Finance Limited",
    short: "Ramchandra Finance",
    role: "Software Developer",
    duration: "Dec 2025 – Present",
    stack: ["Flutter", "Digio", "Razorpay", "Paymate", "REST"],
    highlights: [
      "Built end-to-end e-KYC flows with Digio",
      "Integrated Razorpay & Paymate payments",
      "Shipped fintech mobile modules in production",
      "Collaborated cross-functionally with backend teams"
    ],
    tier: "FINTECH",
    accent: "#E2542C"
  },
  {
    no: "02",
    company: "Software Giant",
    short: "Software Giant",
    role: "Flutter Developer",
    duration: "Feb 2025 – Nov 2025",
    stack: ["Flutter", "Speech APIs", "Gamification"],
    highlights: [
      "Built gamified learning systems for Zap AI",
      "Implemented speech recognition workflows",
      "Added reward animations & engagement loops",
      "Improved user retention with feature iterations"
    ],
    tier: "AI · EDUTECH",
    accent: "#3E5B3A"
  },
  {
    no: "03",
    company: "GNS Media LLC",
    short: "GNS Media",
    role: "Flutter Developer Intern",
    duration: "Jun 2024 – Jan 2025",
    stack: ["Flutter", "REST", "Theming"],
    highlights: [
      "Built investment workflow UI for GetStake",
      "Integrated APIs & investor dashboards",
      "Designed an animated theming system"
    ],
    tier: "FINTECH · INTERN",
    accent: "#B45A1E"
  }
];

const stack = [
  "Flutter",
  "Dart",
  "Firebase",
  "REST APIs",
  "Node.js",
  "MongoDB",
  "MySQL",
  "GitHub",
  "Android Studio",
  "Postman",
  "VS Code"
];

const tiers = [
  {
    name: "Solo Dev",
    sub: "One developer. One mission.",
    points: ["Flutter app, end-to-end", "Firebase + REST integration", "Play Store release"],
    best: "Founders shipping V1"
  },
  {
    name: "App Engineer",
    sub: "Twice the rigour. Production-grade.",
    points: ["Architecture & state management", "Auth, KYC & payments", "Performance & QA"],
    best: "Scaling early-stage products",
    highlighted: true
  },
  {
    name: "Senior Mobile",
    sub: "Maximum stack. Production-grade.",
    points: [
      "Complex flows, payments & integrations",
      "Performance, security & scale",
      "Backend collaboration"
    ],
    best: "Apps with serious user load"
  }
];

const reviews = [
  {
    quote:
      "Ships fast, writes clean Flutter code, and obsesses over the small UI details that make apps feel real.",
    name: "Engineering Lead",
    role: "Fintech, India"
  },
  {
    quote:
      "Took a CRM that nobody wanted to touch and turned it into a mobile experience people actually open.",
    name: "Product Owner",
    role: "Healthcare Platform"
  },
  {
    quote:
      "Migrated our entire ride-booking app to the latest Flutter without breaking a single critical flow.",
    name: "CTO",
    role: "Mobility Startup"
  },
  {
    quote:
      "Built our gamified learning engine — animations, speech, rewards — exactly the way we sketched it.",
    name: "Founder",
    role: "EdTech"
  }
];

export function PortfolioPage() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <motion.p
          initial={{ opacity: 0.3, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
          className="eyebrow"
        >
          Loading · Yash Goswami
        </motion.p>
      </div>
    );
  }

  return (
    <main className="relative min-h-screen bg-cream font-sans text-ink">
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[80] h-[2px] w-full origin-left bg-ink"
      />

      <TopBar />
      <Hero />
      <BigStatement />
      <FeaturedWork />
      <PoweredBy />
      <StatsStrip />
      <ExperienceInteractive />
      <SkillsEducation />
      <Testimonials />
      <Tiers />
      <ResearchPaper />
      <BigCTA />
      <Footer />
    </main>
  );
}

function TopBar() {
  const { scrollY } = useScroll();
  const [isAtTop, setIsAtTop] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (latest <= 10) {
        setIsAtTop(true);
      } else {
        setIsAtTop(false);
      }
    });
  }, [scrollY]);

  // Prevent body scrolling when side menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
          isAtTop && !isOpen
            ? "border-transparent bg-transparent"
            : "border-ink/5 bg-cream/60 backdrop-blur-md shadow-sm"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <Link href="#home" className="eyebrow hover:text-accent transition-colors z-50">
            Yash Goswami · Flutter Dev
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((n) => (
              <NavLink key={n.href} href={n.href} label={n.label} />
            ))}
          </nav>
          
          <div className="hidden md:block">
            <MagneticButton href="#contact">Let&apos;s talk</MagneticButton>
          </div>

          {/* Mobile hamburger toggle button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper text-ink transition hover:bg-ink hover:text-paper md:hidden z-50 shadow-sm"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Side Menu Overlay Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-sm md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0.05, duration: 0.45 }}
              className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-cream p-8 pt-24 shadow-2xl flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="flex flex-col gap-6">
                {navItems.map((n, i) => (
                  <motion.div
                    key={n.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      href={n.href}
                      onClick={() => setIsOpen(false)}
                      className="serif-display text-4xl text-ink hover:text-accent transition-colors block"
                    >
                      {n.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.08 }}
                className="w-full"
              >
                <Link
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full justify-center text-center py-4 text-sm font-medium"
                >
                  Let&apos;s talk
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({
  href,
  label,
  target
}: {
  href: string;
  label: string;
  target?: string;
}) {
  return (
    <Link
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className="group relative text-[13px] text-ink/80 transition hover:text-ink"
    >
      {label}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}

function MagneticButton({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.4 });

  function onMove(e: MouseEvent<HTMLAnchorElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - rect.left - rect.width / 2;
    const dy = e.clientY - rect.top - rect.height / 2;
    x.set(dx * 0.25);
    y.set(dy * 0.3);
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  const base =
    variant === "primary"
      ? "bg-ink text-paper hover:bg-ink/90"
      : "border border-ink/20 text-ink hover:bg-ink/5";

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-medium transition ${base}`}
    >
      {children}
    </motion.a>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tx = useSpring(useTransform(mx, [-1, 1], [-12, 12]), {
    stiffness: 80,
    damping: 14
  });
  const ty = useSpring(useTransform(my, [-1, 1], [-8, 8]), {
    stiffness: 80,
    damping: 14
  });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  }
  function leave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={leave}
      className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-28 md:px-10 md:pt-36"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="eyebrow">ISSUE NO. 001 · 2026 PORTFOLIO</span>
        <span className="eyebrow">FLUTTER · DART · CROSS-PLATFORM · INDIA</span>
      </div>

      <motion.h1
        style={{ x: tx, y: ty }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="serif-display mt-12 text-[clamp(2.5rem,8.5vw,6.75rem)] leading-[1.05] tracking-tight"
      >
        <span className="block">
          <AnimatedWord text="Yash Goswami" />
        </span>
        <span className="block">
          <RotatingTitle words={["Mobile App Developer", "Flutter Developer"]} />
        </span>
      </motion.h1>

      <div className="mt-14 grid items-end gap-8 md:grid-cols-3">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-md text-[15px] leading-relaxed text-ink/75 md:col-span-2"
        >
          I&apos;m <strong className="text-ink">Yash Goswami</strong> — a Flutter
          developer building scalable, high-performance cross-platform mobile
          applications with Flutter, Firebase, REST APIs and modern UI systems.
          From real-time audio rooms to large-scale dashboards, hiring
          platforms and beyond.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap items-center gap-3 md:justify-end"
        >
          <HeroCTA href="#work" variant="primary">
            View Projects <ArrowUpRight size={16} />
          </HeroCTA>
          <HeroCTA href="https://drive.google.com/file/d/1hLeUxyemvq-jDfL9fI_mB0xl-TfbsII9/view?usp=sharing" variant="ghost" target="_blank">
            <Download size={15} /> Resume
          </HeroCTA>
        </motion.div>
      </div>

      <div className="mt-14 grid gap-6 border-t hairline pt-6 sm:grid-cols-2 md:grid-cols-4">
        {[
          ["Crafted by", "Yash Goswami"],
          ["Discipline", "Mobile · Flutter"],
          ["Based in", "India · Remote"],
          ["Status", "Available for work"]
        ].map(([k, v], i) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.06 }}
            className="flex flex-col gap-1"
          >
            <span className="eyebrow">{k}</span>
            <span className="text-sm">{v}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function AnimatedWord({
  text,
  italic = false,
  delay = 0
}: {
  text: string;
  italic?: boolean;
  delay?: number;
}) {
  return (
    <span className="inline-block overflow-hidden whitespace-nowrap pb-[0.12em] align-bottom">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${italic ? "italic text-accent" : ""}`}
      >
        {text}
      </motion.span>
    </span>
  );
}

function RotatingTitle({ words }: { words: string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setI((prev) => (prev + 1) % words.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <span className="inline-block overflow-hidden whitespace-nowrap pb-[0.18em] pr-[0.18em] align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block italic text-accent"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function HeroCTA({
  href,
  variant,
  children,
  target
}: {
  href: string;
  variant: "primary" | "ghost";
  children: ReactNode;
  target?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 14 });
  const sy = useSpring(y, { stiffness: 150, damping: 14 });

  function onMove(e: MouseEvent<HTMLAnchorElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={variant === "primary" ? "btn-primary" : "btn-ghost"}
    >
      {children}
    </motion.a>
  );
}

function BigStatement() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 md:px-10">
      <SectionEyebrow label="Manifesto" />
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="serif-display text-4xl leading-[1.05] md:text-7xl"
      >
        It&apos;s not just code.
        <br />
        It&apos;s the result of obsessive
        <br />
        <span className="italic text-accent">Flutter craftsmanship*.</span>
      </motion.h2>
      <p className="mt-6 max-w-2xl text-sm text-muted">
        * Dart, Firebase, REST APIs, and the occasional 2 AM commit.
      </p>
    </section>
  );
}

function SectionEyebrow({ label }: { label: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <motion.span
        initial={{ width: 0 }}
        whileInView={{ width: 28 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="block h-px bg-ink/40"
      />
      <span className="eyebrow">{label}</span>
    </div>
  );
}

function FeaturedWork() {
  const [activeTab, setActiveTab] = useState<"all" | "company" | "personal">("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for prev, 1 for next
  const [isHovered, setIsHovered] = useState(false);

  const filteredProjects = projects.filter((p) => {
    if (activeTab === "all") return true;
    if (activeTab === "company") return p.category === "company" || p.category === "freelance";
    return p.category === "personal";
  });

  // Reset index when tab changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeTab]);

  // Autoplay effect
  useEffect(() => {
    if (isHovered || filteredProjects.length <= 1) return;
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered, filteredProjects.length]);

  const handleNext = () => {
    if (filteredProjects.length <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    if (filteredProjects.length <= 1) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const currentProject = filteredProjects[currentIndex];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0
    })
  };

  return (
    <section id="work" className="mx-auto w-full max-w-7xl px-5 py-10 md:px-10 overflow-hidden">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b hairline pb-6">
        <div>
          <SectionEyebrow label="Selected work" />
          <h3 className="serif-display text-3xl md:text-5xl">Selected work</h3>
        </div>
        
        {/* Dynamic Category Switcher */}
        <div className="flex gap-1.5 rounded-full border border-ink/10 bg-paper/60 p-1 backdrop-blur-md self-start md:self-auto">
          {[
            { id: "all", label: "All Projects" },
            { id: "company", label: "Company & Freelance" },
            { id: "personal", label: "Personal" }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className="relative rounded-full px-4 py-2 text-xs font-medium transition-colors"
              >
                {isActive && (
                  <motion.span
                    layoutId="active-project-tab"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 250, damping: 25 }}
                  />
                )}
                <span className={`relative z-10 transition-colors duration-200 ${isActive ? "text-paper" : "text-ink/75 hover:text-ink"}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Web View (Desktop) - Normal Vertical List Grid */}
      <div className="hidden md:grid gap-6 mt-10">
        {filteredProjects.map((p, i) => (
          <ProjectRow key={p.name} project={p} index={i} />
        ))}
      </div>

      {/* Mobile/Tablet View - Sliding Carousel */}
      <div 
        className="relative mt-10 min-h-[460px] flex items-center md:hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          {currentProject && (
            <motion.div
              key={currentProject.name}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 250, damping: 25 },
                opacity: { duration: 0.25 }
              }}
              className="w-full"
            >
              <ProjectRow project={currentProject} index={currentIndex} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Carousel controls */}
        {filteredProjects.length > 1 && (
          <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 flex items-center gap-6 z-10">
            <button
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper text-ink transition hover:bg-ink hover:text-paper shadow-sm"
              aria-label="Previous project"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="font-mono text-sm">
              {String(currentIndex + 1).padStart(2, "0")} / {String(filteredProjects.length).padStart(2, "0")}
            </span>
            <button
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper text-ink transition hover:bg-ink hover:text-paper shadow-sm"
              aria-label="Next project"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
      <div className="h-16" /> {/* Spacing spacer for controls */}
    </section>
  );
}

function ProjectRow({
  project,
  index
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="paper-card group relative overflow-hidden p-6 transition-colors duration-300 md:p-8"
    >
      <motion.div
        initial={false}
        animate={{ opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-accent/10"
      />

      <div className="relative grid gap-8 md:grid-cols-[1fr_2fr_1fr] md:items-center">
        <div className="flex items-center gap-4">
          <motion.span
            animate={{ color: hover ? "#E2542C" : "#7A7268" }}
            className="font-mono text-xs"
          >
            {project.no}
          </motion.span>
          <div>
            <p className="eyebrow mb-1">
              {project.category === "personal" ? "Personal Project" : project.category === "freelance" ? "Freelance Project" : "Company Project"}
            </p>
            <motion.h4
              animate={{ x: hover ? 4 : 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="serif-display text-3xl md:text-4xl"
            >
              {project.name}
            </motion.h4>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-2">{project.tagline}</p>
          <p className="text-[15px] leading-relaxed text-ink/80">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="text-right">
            <p className="eyebrow mb-1">Outcome</p>
            <p className="font-mono text-[13px]">{project.metric}</p>
          </div>
          {project.link && project.link !== "#" ? (
            <Link href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <span>Open App</span>
              <motion.span
                animate={{ x: hover ? 4 : 0, y: hover ? -4 : 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 16 }}
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </Link>
          ) : (
            <span className="btn-ghost cursor-default">Private project</span>
          )}
          
          {(project as any).privacyPolicyLink && (
            <Link 
              href={(project as any).privacyPolicyLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs font-semibold uppercase tracking-wider text-accent hover:text-accent/80 transition-colors"
            >
              Privacy Policy
            </Link>
          )}
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ scaleX: hover ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="absolute bottom-0 left-0 h-[2px] w-full bg-accent"
      />
    </div>
  );
}

function PoweredBy() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="stack" className="relative mx-auto w-full max-w-7xl px-5 py-24 md:px-10">
      <SectionEyebrow label="Powered by Flutter*" />
      <h3 className="serif-display text-4xl md:text-6xl">
        An opinionated mobile stack.
      </h3>
      <p className="mt-3 max-w-xl text-sm text-muted">
        * and a thoughtful selection of everything around it.
      </p>

      <div
        className="mt-10 overflow-hidden border-y hairline py-5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex w-max gap-12 whitespace-nowrap animate-marquee"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {[...stack, ...stack].map((s, i) => (
            <span
              key={s + i}
              className="serif-display group cursor-default text-3xl text-ink/80 transition-colors duration-300 hover:text-ink md:text-5xl"
            >
              {s} <span className="text-accent">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  const stats = [
    { value: 2, suffix: "+", label: "Years building" },
    { value: 8, suffix: "+", label: "Apps shipped" },
    { value: 11, suffix: "", label: "Tools in stack" },
    { value: 100, suffix: "%", label: "Cross-platform" }
  ];
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-6 md:px-10">
      <div className="grid divide-y hairline overflow-hidden rounded-3xl border hairline md:grid-cols-4 md:divide-x md:divide-y-0">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex flex-col items-start gap-2 p-6 md:p-8"
          >
            <span className="eyebrow">{s.label}</span>
            <span className="serif-display text-5xl md:text-6xl">
              <Counter to={s.value} />
              {s.suffix}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setV(Math.round(eased * to));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to]);

  return <span ref={ref}>{v}</span>;
}

function ExperienceInteractive() {
  const [active, setActive] = useState(0);
  const current = experience[active];

  return (
    <section id="experience" className="mx-auto w-full max-w-7xl px-5 py-20 md:px-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <SectionEyebrow label="Experience log" />
          <h3 className="serif-display text-3xl md:text-5xl">Experience log</h3>
        </div>
        <span className="eyebrow hidden md:block">Click a role to expand</span>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-[1.1fr_1.4fr]">
        {/* Left rail — interactive tabs */}
        <div className="paper-card overflow-hidden">
          {experience.map((e, i) => {
            const isActive = i === active;
            return (
              <button
                key={e.company}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="relative block w-full border-b hairline px-6 py-5 text-left last:border-b-0"
              >
                {isActive && (
                  <motion.span
                    layoutId="exp-active-bg"
                    className="absolute inset-0 bg-ink"
                    transition={{ type: "spring", stiffness: 220, damping: 28 }}
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="exp-active-bar"
                    className="absolute left-0 top-0 h-full w-[3px] bg-accent"
                    transition={{ type: "spring", stiffness: 220, damping: 28 }}
                  />
                )}

                <div
                  className={`relative flex items-center justify-between gap-4 transition-colors duration-300 ${
                    isActive ? "text-paper" : "text-ink"
                  }`}
                >
                  <div>
                    <p
                      className={`eyebrow ${
                        isActive ? "text-paper/60" : ""
                      }`}
                    >
                      {e.tier}
                    </p>
                    <p className="serif-display mt-1 text-2xl md:text-3xl">
                      {e.short}
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        isActive ? "text-paper/60" : "text-muted"
                      }`}
                    >
                      {e.duration}
                    </p>
                  </div>
                  <motion.span
                    animate={{ rotate: isActive ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 16 }}
                    className={`shrink-0 ${
                      isActive ? "text-paper" : "text-ink/60"
                    }`}
                  >
                    <ArrowUpRight size={20} />
                  </motion.span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right panel — animated details */}
        <div className="paper-card relative overflow-hidden p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.no}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow">{current.role}</p>
                  <h4 className="serif-display mt-1 text-3xl leading-tight md:text-4xl">
                    {current.company}
                  </h4>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-[10.5px] font-mono uppercase tracking-widest text-paper"
                  style={{ background: current.accent }}
                >
                  {current.tier}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {current.stack.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>

              <ul className="mt-6 space-y-3">
                {current.highlights.map((h, i) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 + i * 0.06 }}
                    className="flex items-start gap-3 text-[14px] text-ink/80"
                  >
                    <span
                      className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: current.accent }}
                    />
                    {h}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <div className="flex items-center justify-between border-t hairline pt-4">
                  <span className="eyebrow">{current.duration}</span>
                  <span className="font-mono text-xs text-muted">
                    {String(active + 1).padStart(2, "0")} / {String(experience.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function SkillsEducation() {
  const skills = [
    { title: "Frontend", items: ["Flutter", "Dart"] },
    { title: "Backend", items: ["Firebase", "Node.js", "REST APIs"] },
    { title: "Tools", items: ["Git", "GitHub", "Postman", "Android Studio", "VS Code"] },
    { title: "Databases", items: ["MongoDB", "MySQL", "Local DB"] }
  ];
  return (
    <section id="about" className="mx-auto w-full max-w-7xl px-5 py-20 md:px-10">
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="paper-card p-7 md:col-span-2"
        >
          <SectionEyebrow label="About" />
          <h3 className="serif-display text-3xl leading-tight md:text-5xl">
            A Flutter developer obsessed with shipping things that feel
            <span className="italic text-accent"> inevitable.</span>
          </h3>
          <p className="mt-5 max-w-2xl text-[15px] text-ink/75">
            I focus on building modern, scalable, and high-performance mobile
            applications. My specialty is Flutter, Firebase integration, REST
            APIs, state management, and creating smooth user experiences that
            people quietly fall in love with.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {skills.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border hairline p-4"
              >
                <p className="eyebrow mb-2">{s.title}</p>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <span key={i} className="tag">
                      {i}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="ink-card flex flex-col justify-between p-7"
        >
          <div>
            <p className="eyebrow mb-4 text-paper/60">Education</p>
            <h4 className="serif-display text-3xl">Currently pursuing MCA</h4>
            <p className="mt-2 text-sm text-paper/70">
              Completed BCA in 2024 · Building Flutter apps in parallel since
              college.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3">
            <motion.div whileHover={{ y: -3 }} className="rounded-2xl border border-paper/15 p-4">
              <p className="eyebrow text-paper/60">Degree</p>
              <p className="serif-display mt-1 text-2xl">MCA</p>
              <p className="text-xs text-paper/60">Pursuing</p>
            </motion.div>
            <motion.div whileHover={{ y: -3 }} className="rounded-2xl border border-paper/15 p-4">
              <p className="eyebrow text-paper/60">Degree</p>
              <p className="serif-display mt-1 text-2xl">BCA</p>
              <p className="text-xs text-paper/60">Graduated 2024</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isHovered]);

  const current = reviews[index];

  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-20 md:px-10">
      <div className="flex items-end justify-between border-b hairline pb-6">
        <div>
          <SectionEyebrow label="Reviews" />
          <h3 className="serif-display text-3xl md:text-5xl">
            Words from people <br />
            I&apos;ve shipped with
          </h3>
        </div>
        <span className="eyebrow hidden md:block">Client Testimonials</span>
      </div>

      <div
        className="relative mt-12 overflow-hidden rounded-[32px] border border-ink/10 bg-paper p-8 md:p-14 shadow-sm"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated Progress Line */}
        <div className="absolute bottom-0 left-0 h-[3px] w-full bg-accent/10">
          {!isHovered && (
            <motion.div
              key={index}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 5.5, ease: "linear" }}
              style={{ originX: 0 }}
              className="h-full w-full bg-accent"
            />
          )}
        </div>

        <div className="relative min-h-[180px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-6"
            >
              <span className="serif-display text-6xl text-accent/25 leading-none select-none">&ldquo;</span>
              <p className="serif-display -mt-4 text-2xl leading-snug md:text-4xl text-ink">
                {current.quote}
              </p>
              <div className="flex items-center justify-between border-t border-ink/5 pt-4 text-sm mt-2">
                <div className="flex flex-col">
                  <span className="font-medium text-ink">{current.name}</span>
                  <span className="text-xs text-muted">{current.role}</span>
                </div>
                <span className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation dots */}
      <div className="mt-6 flex justify-center gap-2">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="group relative h-7 w-7 flex items-center justify-center"
            aria-label={`Go to review ${i + 1}`}
          >
            <motion.span
              animate={{
                scale: i === index ? 1.3 : 1,
                backgroundColor: i === index ? "#E2542C" : "rgba(22, 21, 19, 0.2)"
              }}
              className="h-2.5 w-2.5 rounded-full transition-colors group-hover:bg-accent"
            />
          </button>
        ))}
      </div>
    </section>
  );
}

function Tiers() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 md:px-10">
      <SectionEyebrow label="Engagements" />
      <h3 className="serif-display text-4xl md:text-6xl">Choose your stack</h3>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {tiers.map((t, i) => {
          const isLit = hovered === i || (hovered === null && t.highlighted);
          return (
            <motion.div
              key={t.name}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              animate={{ y: isLit ? -6 : 0 }}
              className={`relative flex flex-col gap-5 overflow-hidden rounded-[28px] border p-7 transition-colors duration-300 ${
                isLit
                  ? "border-ink/0 bg-ink text-paper"
                  : "border-ink/10 bg-paper text-ink"
              }`}
            >
              <div>
                <p className={`eyebrow ${isLit ? "text-paper/60" : ""}`}>Tier</p>
                <h4 className="serif-display mt-1 text-3xl">{t.name}</h4>
                <p
                  className={`mt-2 text-sm ${
                    isLit ? "text-paper/70" : "text-ink/70"
                  }`}
                >
                  {t.sub}
                </p>
              </div>

              <ul className="space-y-2 text-sm">
                {t.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-accent">→</span>
                    {p}
                  </li>
                ))}
              </ul>

              <div
                className={`mt-auto rounded-2xl border p-4 text-xs ${
                  isLit
                    ? "border-paper/15 text-paper/70"
                    : "border-ink/10 text-ink/70"
                }`}
              >
                <p className="eyebrow mb-1">Best for</p>
                {t.best}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function ResearchPaper() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-24 md:px-10">
      <SectionEyebrow label="Yash-1 · Open-source human" />
      <h3 className="serif-display text-4xl leading-[1.05] md:text-7xl">
        About <span className="italic text-accent">Yash Goswami</span>
      </h3>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow mb-2">Abstract</p>
          <p className="text-[15px] leading-relaxed text-ink/80">
            We present <strong>Yash-1</strong>, a Flutter developer architecture
            optimized for shipping high-fidelity mobile experiences across a
            wide range of domains. Yash-1 faithfully reproduces key product
            behaviors — clean state management, smooth UI, robust API
            integrations and reliable release cycles — under everyday startup
            conditions. Released as open-for-hire with strong baseline results
            on the production benchmark of multiple Play Store apps.
          </p>

          <p className="eyebrow mb-2 mt-8">Limitations</p>
          <p className="text-[15px] leading-relaxed text-ink/80">
            Heavy dependency on coffee, sound architecture decisions, and
            occasional late-night refactors. Not optimized for cutting corners.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="ink-card p-6 md:p-7"
        >
          <p className="eyebrow mb-3 text-paper/60">BibTeX</p>
          <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[12.5px] leading-relaxed text-paper/85">
{`@misc{yash2026,
  title        = {Yash-1: A Flutter Developer for Mobile-First Products},
  author       = {Goswami, Yash},
  year         = {2026},
  howpublished = {Open for hire},
  email        = {yashgoswami.dev23@gmail.com},
  note         = {Builds cross-platform mobile apps with Flutter,
                  Firebase, REST APIs and clean architecture.}
}`}
          </pre>
        </motion.div>
      </div>
    </section>
  );
}

function BigCTA() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill out all fields.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Failed to send message:", err);
      setStatus("error");
      setErrorMessage("Failed to send message. Please check your network and try again.");
    }
  };

  return (
    <section id="contact" className="mx-auto w-full max-w-7xl px-5 pb-16 pt-10 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="ink-card relative overflow-hidden p-8 md:p-14"
      >
        <p className="eyebrow text-paper/60">Let&apos;s build something amazing</p>
        <h3 className="serif-display mt-4 text-4xl leading-[1.02] md:text-7xl">
          If I can ship complex apps in weeks,
          <br />
          imagine what I can build for
          <span className="italic text-accent"> your product.</span>
        </h3>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="grid gap-3">
            <ContactItem
              icon={<Mail size={14} />}
              label="Email"
              value="yashgoswami.dev23@gmail.com"
              href="mailto:yashgoswami.dev23@gmail.com"
            />
            <ContactItem
              icon={<Phone size={14} />}
              label="Phone"
              value="+91 9027676411"
              href="tel:+919027676411"
            />
            <ContactItem
              icon={<Linkedin size={14} />}
              label="LinkedIn"
              value="linkedin.com/in/yashh-goswami-58b87625a"
              href="https://www.linkedin.com/in/yashh-goswami-58b87625a"
            />
            <ContactItem
              icon={<Github size={14} />}
              label="GitHub"
              value="github.com/yash-goswami23"
              href="https://github.com/yash-goswami23"
            />
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-3 rounded-2xl border border-paper/15 p-5"
          >
            <FormField
              placeholder="Your name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={status === "sending"}
              required
            />
            <FormField
              placeholder="Email address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={status === "sending"}
              required
            />
            <FormField
              placeholder="Tell me about your product"
              name="message"
              value={formData.message}
              onChange={handleChange}
              disabled={status === "sending"}
              textarea
              required
            />

            {status === "success" && (
              <p className="text-xs text-green-400 font-mono mt-1">
                ✓ Message sent successfully! I will get back to you soon.
              </p>
            )}

            {status === "error" && (
              <p className="text-xs text-accent font-mono mt-1">
                ✗ {errorMessage}
              </p>
            )}

            <motion.button
              whileHover={{ scale: status === "sending" ? 1 : 1.01 }}
              whileTap={{ scale: status === "sending" ? 1 : 0.98 }}
              type="submit"
              disabled={status === "sending"}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium transition ${
                status === "sending"
                  ? "bg-paper/50 text-ink/50 cursor-not-allowed"
                  : "bg-paper text-ink hover:bg-paper/90"
              }`}
            >
              {status === "sending" ? (
                <>Sending...</>
              ) : status === "success" ? (
                <>Sent!</>
              ) : (
                <>
                  Send Message <Play size={14} />
                </>
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}

function FormField({
  placeholder,
  textarea,
  ...props
}: {
  placeholder: string;
  textarea?: boolean;
} & ComponentProps<"input" | "textarea">) {
  const sharedProps = {
    placeholder,
    className:
      "w-full rounded-xl border border-paper/15 bg-transparent p-3 text-sm text-paper outline-none transition placeholder:text-paper/40 focus:border-accent",
    ...props
  } as any;
  return textarea ? (
    <textarea {...sharedProps} className={`${sharedProps.className} min-h-28`} />
  ) : (
    <input {...sharedProps} />
  );
}

function ContactItem({
  icon,
  label,
  value,
  href
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <motion.a
      whileHover={{ x: 4 }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-2xl border border-paper/15 px-5 py-4 transition hover:bg-paper/5"
    >
      <div>
        <span className="eyebrow text-paper/60">{label}</span>
        <p className="mt-1 text-sm text-paper">{value}</p>
      </div>
      <motion.span
        className="text-paper/60"
        whileHover={{ rotate: 12 }}
      >
        {icon}
      </motion.span>
    </motion.a>
  );
}

function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-12 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <p className="eyebrow mb-2">Built by</p>
          <p className="serif-display text-3xl">Yash Goswami</p>
          <p className="mt-2 max-w-sm text-sm text-muted">
            A Flutter developer building mobile apps people quietly love.
            Available for freelance, remote roles and collaborations.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="eyebrow">Navigate</span>
          {navItems.map((n) => (
            <NavLink key={n.href} href={n.href} label={n.label} />
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <span className="eyebrow">Elsewhere</span>
          <NavLink href="https://github.com/yash-goswami23" label="GitHub ↗" target="_blank" />
          <NavLink
            href="https://www.linkedin.com/in/yashh-goswami-58b87625a"
            label="LinkedIn ↗"
            target="_blank"
          />
          <NavLink href="mailto:yashgoswami.dev23@gmail.com" label="Email ↗" target="_blank" />
        </div>
      </div>
      <div className="border-t hairline">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-muted md:flex-row md:items-center md:px-10">
          <span>© {new Date().getFullYear()} Yash Goswami. All rights reserved.</span>
          <span className="eyebrow">
            Crafted with Next.js, Tailwind & Framer Motion{" "}
            <Sparkles className="inline" size={12} />
          </span>
        </div>
      </div>
    </footer>
  );
}
