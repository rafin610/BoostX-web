import { MotionConfig } from "framer-motion";
import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/boostx/about";
import { Download } from "@/components/boostx/download";
import { Faq } from "@/components/boostx/faq";
import { Features } from "@/components/boostx/features";
import { Footer } from "@/components/boostx/footer";
import { Hero } from "@/components/boostx/hero";
import { Nav } from "@/components/boostx/nav";
import { Showcase } from "@/components/boostx/showcase";
import { WhyBoostX } from "@/components/boostx/why-boostx";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Features />
        <Showcase />
        <WhyBoostX />
        <Download />
        <Faq />
      </main>
      <Footer />
    </MotionConfig>
  );
}
