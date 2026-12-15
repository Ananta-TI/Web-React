import { useState, useEffect, useContext, useRef, memo } from "react";
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  Music2,
  Globe,
  House,
  User,
  Folder,
  Award,
  Palette,
  ScanText,
  ChevronDown,
  Gamepad2,
  Sun,
  Moon,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useAnimate,
} from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate, useLocation } from "react-router-dom";
import GooeyNav from "../components/GooeyNav";
import { usePageTransition } from "../components/Shared/PageTransition";

// ==========================================
// TOMBOL THEME BARU
// ==========================================
const ThemeToggleButton = memo(function ThemeToggleButton({
  isDarkMode,
  onClick,
  disabled,
  className = "",
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      whileHover={disabled ? {} : { scale: 1.06 }}
      whileTap={disabled ? {} : { scale: 0.94 }}
      className={`cursor-none cursor-target relative h-9 w-[74px] overflow-hidden rounded-full border p-1 shadow-lg backdrop-blur-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 disabled:cursor-not-allowed disabled:opacity-60 ${
        isDarkMode
          ? "border-white/15 bg-zinc-950/70 shadow-black/30"
          : "border-zinc-200/80 bg-white/70 shadow-zinc-300/40"
      } ${className}`}
    >
      <span
        className={`absolute inset-0 transition-opacity duration-300 ${
          isDarkMode
            ? "bg-[radial-gradient(circle_at_75%_50%,rgba(16,185,129,0.22),transparent_45%)]"
            : "bg-[radial-gradient(circle_at_25%_50%,rgba(250,204,21,0.24),transparent_45%)]"
        }`}
      />

      <span className="relative z-10 flex h-full items-center justify-between px-1.5">
        <Sun
          size={15}
          className={`transition-all duration-300 ${
            isDarkMode ? "text-zinc-500" : "text-amber-500"
          }`}
        />
        <Moon
          size={14}
          className={`transition-all duration-300 ${
            isDarkMode ? "text-emerald-300" : "text-zinc-400"
          }`}
        />
      </span>

      <motion.span
        animate={{
          x: isDarkMode ? 36 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 30,
        }}
        className={`absolute left-1 top-1 z-20 flex h-7 w-7 items-center justify-center rounded-full shadow-md transition-colors duration-300 ${
          isDarkMode
            ? "bg-zinc-100 text-zinc-950 shadow-black/30"
            : "bg-zinc-950 text-white shadow-zinc-400/40"
        }`}
      >
        <motion.span
          key={isDarkMode ? "moon" : "sun"}
          initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.22 }}
        >
          {isDarkMode ? <Moon size={15} /> : <Sun size={15} />}
        </motion.span>
      </motion.span>
    </motion.button>
  );
});

// ==========================================
// LEDAKAN PARTIKEL SAAT ISLAND JADI HAMBURGER
// ==========================================
const BURST_PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
  const distance = 46 + (i % 3) * 14;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    size: 4 + (i % 3) * 2,
    delay: (i % 4) * 0.02,
  };
});

function IslandBurst({ isDarkMode }) {
  const color = isDarkMode ? "#f4f4f5" : "#18181b";
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20"
    >
      {/* Gelombang kejut */}
      <motion.span
        className="absolute inset-0 rounded-full border-2"
        style={{ borderColor: color }}
        initial={{ scale: 1, opacity: 0.9 }}
        animate={{ scale: 2.4, opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.span
        className="absolute inset-0 rounded-full border"
        style={{ borderColor: color }}
        initial={{ scale: 1, opacity: 0.7 }}
        animate={{ scale: 1.8, opacity: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Partikel */}
      {BURST_PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-1/2 rounded-full"
          style={{
            width: p.size,
            height: p.size,
            marginLeft: -p.size / 2,
            marginTop: -p.size / 2,
            background: color,
          }}
          initial={{ x: 0, y: 0, scale: 1.4, opacity: 1 }}
          animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
          transition={{ duration: 0.75, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </span>
  );
}

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const { isDarkMode, setIsDarkMode } = useContext(ThemeContext);
  const [isThemeChanging, setIsThemeChanging] = useState(false);
  const [isShowcaseOpen, setIsShowcaseOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 100 : false
  );
  const [isDesktopShowcaseOpen, setIsDesktopShowcaseOpen] = useState(false);

  const [isMorphing, setIsMorphing] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Pill penuh hanya di desktop saat mentok atas; selain itu jadi hamburger.
  // Saat sidebar terbuka tetap hamburger supaya tombol tutupnya tidak hilang.
  const isCompact = isMobile || isScrolled || isOpen;
  // Pill dibuat kebalikan dari tema supaya kontras dengan latar halaman
  const pillIsDark = !isDarkMode;
  const { transitionTo } = usePageTransition();

  const islandTransition = shouldReduceMotion
    ? { duration: 0 }
    : { layout: { type: "spring", stiffness: 210, damping: 21, mass: 1 } };

  const contentTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.4, ease: [0.22, 1, 0.36, 1] };

  const iconTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring", stiffness: 380, damping: 14, delay: 0.12 };

  // Efek fantasi: jelly, ledakan partikel, kilau
  const [islandScope, animateIsland] = useAnimate();
  const [burstId, setBurstId] = useState(null);
  const [sweepId, setSweepId] = useState(null);
  const pendingMorph = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (shouldReduceMotion || !islandScope.current) return;

    pendingMorph.current = isCompact ? "compact" : "full";

    // Squash & stretch ala jelly saat berubah bentuk
    animateIsland(
      islandScope.current,
      {
        scaleX: [1, 1.1, 0.9, 1.04, 0.98, 1],
        scaleY: [1, 0.78, 1.12, 0.96, 1.02, 1],
      },
      { duration: 0.85, ease: "easeInOut" }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCompact]);

  const handleMorphComplete = () => {
    setIsMorphing(false);
    const target = pendingMorph.current;
    pendingMorph.current = null;
    if (target === "compact") setBurstId(Date.now());
    if (target === "full") setSweepId(Date.now());
  };

  useEffect(() => {
    if (!burstId) return;
    const t = setTimeout(() => setBurstId(null), 900);
    return () => clearTimeout(t);
  }, [burstId]);

  useEffect(() => {
    if (!sweepId) return;
    const t = setTimeout(() => setSweepId(null), 1100);
    return () => clearTimeout(t);
  }, [sweepId]);

  useEffect(() => {
    if (isCompact) setIsDesktopShowcaseOpen(false);
  }, [isCompact]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 100;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isThemeChanging) {
      document.body.classList.add("theme-changing");
      const root = document.documentElement;

      if (isDarkMode) {
        root.style.setProperty("--circle-bg-color", "rgb(243,244,246)");
      } else {
        root.style.setProperty("--circle-bg-color", "rgb(39,39,42)");
      }
    } else {
      document.body.classList.remove("theme-changing");
    }

    return () => document.body.classList.remove("theme-changing");
  }, [isThemeChanging, isDarkMode]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();

    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    if (!isMobile && isOpen) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", checkMobile);
    };
  }, [isMobile, isOpen]);

  useEffect(() => {
    if (!isMobile || !isOpen) {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      return;
    }

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [isOpen, isMobile]);

  useEffect(() => {
    if (!window.lenis) return;

    if (isMobile && isOpen) {
      window.lenis.stop();
    } else {
      window.lenis.start();
    }

    return () => {
      window.lenis?.start();
    };
  }, [isOpen, isMobile]);

  const handleToggleSidebar = () => setIsOpen((prev) => !prev);

  const handleDarkModeToggle = async (event) => {
    if (isThemeChanging) return;

    document.body.classList.add("is-transitioning");
    setIsThemeChanging(true);

    if (!document.startViewTransition) {
      setIsDarkMode((prev) => !prev);
      setIsOpen(false);
      setIsThemeChanging(false);
      document.body.classList.remove("is-transitioning");
      return;
    }

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(() => {
      setIsDarkMode((prev) => !prev);
      setIsOpen(false);
    });

    try {
      await transition.ready;

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 1000,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    } catch (error) {
      console.error("Animasi gagal:", error);
    } finally {
      setIsThemeChanging(false);
      document.body.classList.remove("is-transitioning");
    }
  };

  const scrollToTopSmooth = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, {
        duration: 1,
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const scrollToSection = (selector) => {
    const element = document.querySelector(selector);

    if (!element) return;

    const offsetMap = {
      "#home": 0,
      "#about": 100,
      "#projects": 95,
      "#contact": -85,
    };

    const offset = offsetMap[selector] ?? 0;

    if (window.lenis) {
      window.lenis.scrollTo(element, {
        offset,
        duration: 3,
      });
      return;
    }

    const y = element.getBoundingClientRect().top + window.pageYOffset + offset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  const getTransitionLabel = (link) => {
    if (link === "/") return "HOME";
    if (link === "/all-projects") return "PROJECTS";
    if (link === "/certificates") return "CERTIFICATES";
    if (link === "/scanner") return "SCANNER";
    if (link === "/art") return "ART";
    if (link === "/activity") return "ACTIVITY";

    return "ANANTA";
  };

  const handleNavigation = (link) => {
    setIsOpen(false);
    setIsDesktopShowcaseOpen(false);

    setTimeout(() => {
      if (link.startsWith("#")) {
        if (location.pathname !== "/") {
          transitionTo(() => {
            navigate("/");

            requestAnimationFrame(() => {
              setTimeout(() => {
                scrollToSection(link);
              }, 150);
            });
          }, "HOME");

          return;
        }

        scrollToSection(link);
        return;
      }

      if (link === location.pathname) {
        scrollToTopSmooth();
        return;
      }

      transitionTo(() => {
        navigate(link);
      }, getTransitionLabel(link));
    }, 80);
  };

  const getViewportHeight = () =>
    typeof window !== "undefined" ? window.innerHeight : 800;

  const initialPath = `M100 0 L100 ${getViewportHeight()} Q-100 ${
    getViewportHeight() / 2
  } 100 0`;

  const targetPath = `M100 0 L100 ${getViewportHeight()} Q100 ${
    getViewportHeight() / 2
  } 100 0`;

  const curveVariants = {
    initial: { d: initialPath },
    enter: {
      d: targetPath,
      transition: { duration: isMobile ? 0.6 : 1, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: initialPath,
      transition: { duration: isMobile ? 0.4 : 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <div className="relative">
      {/* Top Bar / Navbar — "Dynamic Island" */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-0 z-[60] flex ${
          isCompact
            ? isScrolled
              ? "justify-end px-4 pt-4 md:px-8"
              : "justify-end px-6 pt-5 md:px-12"
            : "justify-center px-6 pt-5 md:px-12"
        }`}
      >
        <div
          ref={islandScope}
          className="pointer-events-auto relative"
        >
        <motion.div
          layout
          initial={false}
          transition={islandTransition}
          onLayoutAnimationStart={() => setIsMorphing(true)}
          onLayoutAnimationComplete={handleMorphComplete}
          style={{ borderRadius: 9999 }}
          className={`relative shadow-xl transition-colors duration-500 ${
            isCompact || isMorphing ? "overflow-hidden" : "overflow-visible"
          } ${
            isCompact
              ? isDarkMode
                ? "border border-transparent bg-zinc-100 hover:bg-white"
                : "border border-transparent bg-zinc-900 hover:bg-zinc-800"
              : pillIsDark
                ? "border border-white/10 bg-zinc-900/85 shadow-black/30 backdrop-blur-xl"
                : "border border-zinc-200/80 bg-white/85 shadow-black/40 backdrop-blur-xl"
          }`}
        >
          {/* Kilau menyapu saat kembali jadi pill */}
          <motion.span
            layout
            aria-hidden="true"
            transition={islandTransition}
            style={{ borderRadius: 9999 }}
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          >
            <AnimatePresence>
              {sweepId && (
                <motion.span
                  key={sweepId}
                  className={`absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent to-transparent ${
                    pillIsDark ? "via-white/40" : "via-black/15"
                  }`}
                  initial={{ x: "-120%" }}
                  animate={{ x: "420%" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
                />
              )}
            </AnimatePresence>
          </motion.span>

          <AnimatePresence initial={false} mode="popLayout">
            {isCompact ? (
              <motion.button
                key="island-compact"
                layout="position"
                type="button"
                aria-pressed={isOpen}
                aria-label="Menu"
                onClick={() => setIsOpen((prev) => !prev)}
                initial={{ opacity: 0, scale: 0, rotate: -220, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
                exit={{
                  opacity: 0,
                  scale: 0,
                  rotate: 220,
                  filter: "blur(8px)",
                  transition: contentTransition,
                }}
                transition={iconTransition}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.85 }}
                className={`group flex h-[68px] w-[68px] items-center justify-center cursor-none cursor-target ${
                  isDarkMode ? "text-zinc-900" : "text-white"
                }`}
              >
                <span className="sr-only">Menu</span>
                <svg
                  className="pointer-events-none h-7 w-7 fill-current"
                  viewBox="0 0 16 16"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    className="origin-center -translate-y-[5px] translate-x-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-[[aria-pressed=true]]:translate-x-0 group-[[aria-pressed=true]]:translate-y-0 group-[[aria-pressed=true]]:rotate-[315deg]"
                    y="7"
                    width="9"
                    height="2"
                    rx="1"
                  ></rect>
                  <rect
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-[[aria-pressed=true]]:rotate-45"
                    y="7"
                    width="16"
                    height="2"
                    rx="1"
                  ></rect>
                  <rect
                    className="origin-center translate-y-[5px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-[[aria-pressed=true]]:translate-y-0 group-[[aria-pressed=true]]:-rotate-[225deg]"
                    y="7"
                    width="9"
                    height="2"
                    rx="1"
                  ></rect>
                </svg>
              </motion.button>
            ) : (
              <motion.nav
                key="island-full"
                layout="position"
                initial={{
                  opacity: 0,
                  scale: 0.6,
                  letterSpacing: "0.4em",
                  filter: "blur(12px)",
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  letterSpacing: "0em",
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  scale: 0.3,
                  x: 220,
                  filter: "blur(14px)",
                }}
                transition={contentTransition}
                className="flex items-center gap-6 whitespace-nowrap py-2 pl-6 pr-2 lg:gap-8"
              >
              {[
                "/all-projects",
                "/certificates",
                "/scanner",
                "/art",
                "/activity",
              ].includes(location.pathname) ? (
                <>
                  <button
                    onClick={() => handleNavigation("/")}
                    className={`relative group px-2 py-1 text-sm font-bold uppercase tracking-widest cursor-none cursor-target transition-colors duration-300 ${
                      pillIsDark
                        ? "text-zinc-400 hover:text-white"
                        : "text-zinc-500 hover:text-zinc-900"
                    }`}
                  >
                    <span>Home</span>
                    <span
                      className={`absolute bottom-0 left-1/2 w-0 h-[2px] -translate-x-1/2 transition-all duration-300 group-hover:w-full ${
                        pillIsDark ? "bg-white" : "bg-zinc-900"
                      }`}
                    ></span>
                  </button>

                  <div
                    className={`h-4 w-[1px] ${
                      pillIsDark ? "bg-zinc-700" : "bg-gray-300"
                    }`}
                  ></div>

                  {[
                    { name: "Certificates", link: "/certificates" },
                    { name: "All Projects", link: "/all-projects" },
                    { name: "Scanner", link: "/scanner" },
                    { name: "Art", link: "/art" },
                    { name: "Activity", link: "/activity" },
                  ].map((item) => {
                    const isActive = location.pathname === item.link;

                    return (
                      <button
                        key={item.name}
                        onClick={() => handleNavigation(item.link)}
                        className={`relative group px-2 py-1 text-sm font-bold uppercase tracking-widest cursor-none cursor-target transition-colors duration-300 flex items-center gap-2 ${
                          isActive
                            ? pillIsDark
                              ? "text-emerald-400"
                              : "text-emerald-600"
                            : pillIsDark
                              ? "text-zinc-400 hover:text-white"
                              : "text-zinc-500 hover:text-zinc-900"
                        }`}
                      >
                        {item.name}

                        {isActive && (
                          <motion.span
                            layoutId="activeDot"
                            className="absolute -top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                          />
                        )}

                        {!isActive && (
                          <span
                            className={`absolute bottom-0 left-1/2 w-0 h-[2px] -translate-x-1/2 transition-all duration-300 group-hover:w-full ${
                              pillIsDark ? "bg-white" : "bg-zinc-900"
                            }`}
                          ></span>
                        )}
                      </button>
                    );
                  })}
                </>
              ) : (
                <>
                  {[
                    { name: "Home", link: "/" },
                    { name: "About", link: "#about" },
                    { name: "Projects", link: "#projects" },
                  ].map((item) => (
                    <button
                      key={item.name}
                      onClick={() => handleNavigation(item.link)}
                      className={`relative group px-2 py-1 text-sm font-bold uppercase tracking-widest cursor-none cursor-target transition-colors duration-300 ${
                        pillIsDark
                          ? "text-zinc-400 hover:text-white"
                          : "text-zinc-500 hover:text-zinc-900"
                      }`}
                    >
                      <span>{item.name}</span>
                      <span
                        className={`absolute bottom-0 left-1/2 w-0 h-[2px] -translate-x-1/2 transition-all duration-300 group-hover:w-full ${
                          pillIsDark ? "bg-white" : "bg-zinc-900"
                        }`}
                      ></span>
                    </button>
                  ))}

                  <div className="relative py-2">
                    <button
                      onClick={() =>
                        setIsDesktopShowcaseOpen(!isDesktopShowcaseOpen)
                      }
                      className={`relative group px-2 py-1 flex items-center gap-1 text-sm font-bold uppercase tracking-widest cursor-none cursor-target transition-colors duration-300 ${
                        pillIsDark
                          ? isDesktopShowcaseOpen
                            ? "text-white"
                            : "text-zinc-400 hover:text-white"
                          : isDesktopShowcaseOpen
                            ? "text-zinc-900"
                            : "text-zinc-500 hover:text-zinc-900"
                      }`}
                    >
                      <span>Showcase</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${
                          isDesktopShowcaseOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                      <span
                        className={`absolute bottom-0 left-1/2 w-0 h-[2px] -translate-x-1/2 transition-all duration-300 group-hover:w-full ${
                          pillIsDark ? "bg-white" : "bg-zinc-900"
                        }`}
                      ></span>
                    </button>

                    <AnimatePresence>
                      {isDesktopShowcaseOpen && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            y: 15,
                            scale: 0.95,
                            filter: "blur(4px)",
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            filter: "blur(0px)",
                          }}
                          exit={{
                            opacity: 0,
                            y: 10,
                            scale: 0.95,
                            filter: "blur(4px)",
                          }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className={`absolute top-[120%] left-1/2 -translate-x-1/2 w-56 p-2 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl border ${
                            isDarkMode
                              ? "bg-zinc-900/80 border-zinc-700/50 shadow-black/50"
                              : "bg-white/90 border-gray-200/50 shadow-gray-200/50"
                          }`}
                        >
                          <div className="flex flex-col gap-1">
                            {[
                              {
                                name: "Certificates",
                                link: "/certificates",
                                icon: <Award size={16} />,
                              },
                              {
                                name: "All Projects",
                                link: "/all-projects",
                                icon: <Folder size={16} />,
                              },
                              {
                                name: "Scanner",
                                link: "/scanner",
                                icon: <ScanText size={16} />,
                              },
                              {
                                name: "Art",
                                link: "/art",
                                icon: <Palette size={16} />,
                              },
                              {
                                name: "Activity",
                                link: "/activity",
                                icon: <Gamepad2 size={16} />,
                              },
                            ].map((sub, index) => (
                              <motion.button
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 + 0.1 }}
                                key={sub.name}
                                onClick={() => {
                                  handleNavigation(sub.link);
                                  setIsDesktopShowcaseOpen(false);
                                }}
                                className={`group flex items-center justify-between w-full text-left px-4 py-3 rounded-xl text-sm font-bold tracking-wider cursor-none cursor-target transition-all duration-200 ${
                                  isDarkMode
                                    ? "text-zinc-300 hover:bg-zinc-800 hover:text-white"
                                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                                }`}
                              >
                                <span className="transform transition-transform duration-200 group-hover:translate-x-1">
                                  {sub.name}
                                </span>
                                <span
                                  className={`transform transition-transform duration-200 group-hover:scale-110 ${
                                    isDarkMode
                                      ? "text-zinc-500 group-hover:text-emerald-400"
                                      : "text-zinc-400 group-hover:text-emerald-600"
                                  }`}
                                >
                                  {sub.icon}
                                </span>
                              </motion.button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    onClick={() => handleNavigation("#contact")}
                    className={`relative group px-2 py-1 text-sm font-bold uppercase tracking-widest cursor-none cursor-target transition-colors duration-300 ${
                      pillIsDark
                        ? "text-zinc-400 hover:text-white"
                        : "text-zinc-500 hover:text-zinc-900"
                    }`}
                  >
                    <span>Contact</span>
                    <span
                      className={`absolute bottom-0 left-1/2 w-0 h-[2px] -translate-x-1/2 transition-all duration-300 group-hover:w-full ${
                        pillIsDark ? "bg-white" : "bg-zinc-900"
                      }`}
                    ></span>
                  </button>
                </>
              )}

              <div
                className={`h-4 w-[1px] ml-2 ${
                  pillIsDark ? "bg-zinc-700" : "bg-gray-300"
                }`}
              ></div>

              <ThemeToggleButton
                isDarkMode={isDarkMode}
                onClick={handleDarkModeToggle}
                disabled={isThemeChanging}
              />
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Ledakan partikel saat mendarat jadi hamburger */}
        <AnimatePresence>
          {burstId && <IslandBurst key={burstId} isDarkMode={isDarkMode} />}
        </AnimatePresence>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 md:bg-black/20"
          onClick={handleToggleSidebar}
        />
      )}

      {/* Sidebar Container */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            className="fixed top-0 right-0 h-full z-50 flex flex-row"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{
              duration: isMobile ? 0.6 : 0.8,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            {/* SVG Curve Effect */}
            <motion.svg
              className="w-[99px] h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                fill={isDarkMode ? "rgb(243,244,246)" : "rgb(39,39,42)"}
                variants={curveVariants}
                initial="initial"
                animate="enter"
                exit="exit"
              />
            </motion.svg>

            {/* Menu Panel */}
            <div
              className={`h-full ${isMobile ? "w-screen" : "w-[480px]"} ${
                isDarkMode
                  ? "bg-gray-100 text-gray-900"
                  : "bg-zinc-800 text-white"
              } p-6 md:p-8 flex flex-col overflow-hidden`}
            >
              <div className="flex-none">
                <div className="flex items-center justify-between mt-8 md:mt-10 mb-5">
                  <span className="text-lg md:text-xl font-semibold tracking-wide uppercase">
                    Navigation
                  </span>
                </div>
                <div className="h-[1px] w-full mt-2 mb-6 bg-zinc-800/20 dark:bg-zinc-400/20"></div>
              </div>

              <nav className="flex-1 space-y-4 md:space-y-6">
                {[
                  "/all-projects",
                  "/certificates",
                  "/scanner",
                  "/art",
                  "/activity",
                ].includes(location.pathname) ? (
                  <div className="flex flex-col space-y-6">
                    {[
                      {
                        name: "Certificates",
                        link: "/certificates",
                        icon: <Award size={32} />,
                      },
                      {
                        name: "All Projects",
                        link: "/all-projects",
                        icon: <Folder size={32} />,
                      },
                      {
                        name: "Scanner",
                        link: "/scanner",
                        icon: <ScanText size={32} />,
                      },
                      {
                        name: "Art",
                        link: "/art",
                        icon: <Palette size={32} />,
                      },
                      {
                        name: "Activity",
                        link: "/activity",
                        icon: <Gamepad2 size={32} />,
                      },
                    ]
                      .filter((item) => location.pathname !== item.link)
                      .map((item, index) => (
                        <motion.button
                          key={item.name}
                          onClick={() => handleNavigation(item.link)}
                          className="cursor-target cursor-none relative text-2xl font-lyrae md:text-4xl transition-transform flex items-center justify-between w-full"
                          initial={{ opacity: 0, y: 15 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            transition: { delay: index * 0.1 },
                          }}
                        >
                          <span>{item.name}</span>
                          {item.icon}
                        </motion.button>
                      ))}

                    <motion.button
                      onClick={() => handleNavigation("/")}
                      className="cursor-target cursor-none relative text-2xl font-lyrae md:text-4xl pt-4 border-t border-zinc-500/20 w-full text-left"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { delay: 0.4 } }}
                    >
                      ← Back to Home
                    </motion.button>
                  </div>
                ) : (
                  [
                    { name: "Home", link: "#home", style: <House size={32} /> },
                    {
                      name: "About",
                      link: "#about",
                      style: <User size={32} />,
                    },
                    {
                      name: "Projects",
                      link: "#projects",
                      style: <Folder size={32} />,
                    },
                    {
                      name: "Showcase",
                      isDropdown: true,
                      style: (
                        <motion.div
                          animate={{ rotate: isShowcaseOpen ? 180 : 0 }}
                        >
                          <ChevronDown size={32} />
                        </motion.div>
                      ),
                      subItems: [
                        {
                          name: "Certificates",
                          link: "/certificates",
                          icon: <Award size={22} />,
                        },
                        {
                          name: "Scanner",
                          link: "/scanner",
                          icon: <ScanText size={22} />,
                        },
                        {
                          name: "Art",
                          link: "/art",
                          icon: <Palette size={22} />,
                        },
                        {
                          name: "Activity",
                          link: "/activity",
                          icon: <Gamepad2 size={22} />,
                        },
                      ],
                    },
                    {
                      name: "Contact",
                      link: "#contact",
                      style: <Mail size={32} />,
                    },
                  ].map((item, index) => (
                    <div key={item.name} className="flex flex-col w-full">
                      <motion.button
                        onClick={() =>
                          item.isDropdown
                            ? setIsShowcaseOpen(!isShowcaseOpen)
                            : handleNavigation(item.link)
                        }
                        className="cursor-target cursor-none relative flex items-center text-2xl md:text-4xl font-lyrae w-full py-1"
                        onMouseEnter={() =>
                          !isMobile && setHoveredLink(item.name)
                        }
                        onMouseLeave={() => !isMobile && setHoveredLink(null)}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          transition: { delay: index * 0.1 },
                        }}
                      >
                        <span>{item.name}</span>
                        <div className="ml-auto">{item.style}</div>
                      </motion.button>

                      <AnimatePresence>
                        {item.isDropdown && isShowcaseOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden flex flex-col pl-6 space-y-3 mt-2 border-l-2 border-zinc-500/30"
                          >
                            {item.subItems.map((sub) => (
                              <button
                                key={sub.name}
                                onClick={() => handleNavigation(sub.link)}
                                className="flex cursor-target cursor-none items-center justify-between text-xl md:text-2xl font-lyrae text-zinc-400 hover:text-current transition-colors"
                              >
                                <span>{sub.name}</span>
                                {sub.icon}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))
                )}
              </nav>

              <div className="flex-none mt-auto">
                <span className="block mb-2 text-sm font-bold tracking-wide uppercase">
                  Links
                </span>

                <div className="h-[1px] w-full bg-zinc-800/20 dark:bg-zinc-400/20 mb-6"></div>

                <div className="flex flex-wrap gap-4 font-mono font-bold mb-8">
                  {[
                    {
                      name: "Github",
                      url: "https://github.com/Ananta-TI",
                      icon: <Github size={18} />,
                    },
                    {
                      name: "LinkedIn",
                      url: "https://www.linkedin.com/in/ananta-firdaus-93448328b/",
                      icon: <Linkedin size={18} />,
                    },
                    {
                      name: "Instagram",
                      url: "https://instagram.com/ntakunti_14",
                      icon: <Instagram size={18} />,
                    },
                    {
                      name: "Tiktok",
                      url: "https://tiktok.com/@ntakunti_14",
                      icon: <Music2 size={18} />,
                    },
                    {
                      name: "Email",
                      url: "mailto:anantafirdaus14@gmail.com",
                      icon: <Mail size={18} />,
                    },
                  ].map((link) => (
                    <motion.a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`relative flex items-center gap-2 cursor-target cursor-none hover:underline transition-colors ${
                        isDarkMode
                          ? "text-gray-900 hover:text-gray-600"
                          : "text-white hover:text-gray-300"
                      }`}
                      onMouseEnter={() => setHoveredLink(link.name)}
                      onMouseLeave={() => setHoveredLink(null)}
                      animate={
                        hoveredLink === link.name
                          ? {
                              x:
                                (mousePosition.x / window.innerWidth) * 5 - 2.5,
                              y:
                                (mousePosition.y / window.innerHeight) * 5 -
                                2.5,
                            }
                          : { x: 0, y: 0 }
                      }
                    >
                      {link.icon} {link.name}
                    </motion.a>
                  ))}
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <ThemeToggleButton
                    isDarkMode={isDarkMode}
                    onClick={handleDarkModeToggle}
                    disabled={isThemeChanging}
                  />

                  <button
                    className={`p-2 border rounded cursor-target cursor-none transition-all hover:scale-105 active:scale-95 ${
                      isDarkMode ? "border-gray-300" : "border-zinc-600"
                    }`}
                  >
                    <Globe
                      className={`w-5 h-5 ${
                        isDarkMode ? "text-gray-900" : "text-white"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}