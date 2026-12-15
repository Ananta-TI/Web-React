import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";
import { usePageTransition } from "../components/Shared/PageTransition";
import DecryptedText from "../components/Shared/DecryptedText";
import Seo from "../components/Seo";

export default function NotFound() {
  const { isDarkMode } = useContext(ThemeContext);
  const { transitionTo } = usePageTransition();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const goHome = (e) => {
    e.preventDefault();
    transitionTo(() => navigate("/"), "ANANTA");
  };

  return (
    <section
      className={`flex min-h-screen flex-col items-center justify-center px-4 text-center transition-colors duration-500 ${
        isDarkMode ? "bg-zinc-900 text-white" : "bg-[#faf9f9] text-black"
      }`}
    >
      <Seo title="Halaman tidak ditemukan" path="/404" noindex />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl"
      >
        <p
          aria-hidden="true"
          className="font-lyrae text-[clamp(6rem,22vw,14rem)] font-bold leading-none tracking-tight"
        >
          <DecryptedText
            text="404"
            speed={60}
            maxIterations={20}
            sequential
            animateOn="view"
          />
        </p>

        <h1 className="mt-4 font-lyrae text-3xl font-bold sm:text-4xl">
          Halaman tidak ditemukan
        </h1>

        <p
          className={`mx-auto mt-4 max-w-md font-mono text-sm leading-relaxed sm:text-base ${
            isDarkMode ? "text-zinc-400" : "text-gray-600"
          }`}
        >
          Halaman{" "}
          <code className="break-all">{pathname}</code> tidak ada atau sudah
          dipindahkan.
        </p>

        <Link
          to="/"
          onClick={goHome}
          className={`cursor-target mt-10 inline-flex items-center gap-2 border-2 px-6 py-3 font-mono font-bold transition-colors ${
            isDarkMode
              ? "border-white hover:bg-white hover:text-zinc-900"
              : "border-black hover:bg-black hover:text-white"
          }`}
        >
          ← Kembali ke beranda
        </Link>
      </motion.div>
    </section>
  );
}
