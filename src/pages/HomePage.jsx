import { lazy, Suspense } from "react";
import Hero from "../components/Home/hero";
import Seo from "../components/Seo";

const Hero2 = lazy(() => import("../components/Shared/TextPressure"));
const About = lazy(() => import("./about"));
const Project = lazy(() => import("./project"));

function SectionFallback({ height = "50vh" }) {
  return (
    <div
      className="w-full bg-background"
      style={{ minHeight: height }}
      aria-hidden="true"
    />
  );
}

export default function HomePage({ isAppLoading }) {
  return (
    <>
      <Seo path="/" />
      <Hero isAppLoading={isAppLoading} />

      <Suspense fallback={<SectionFallback height="45vh" />}>
        <Hero2 />
      </Suspense>

      <Suspense fallback={<SectionFallback height="100vh" />}>
        <About />
      </Suspense>

      <Suspense fallback={<SectionFallback height="100vh" />}>
        <Project />
      </Suspense>
    </>
  );
}