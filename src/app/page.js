'use client'
import Footer from "@/components/Footer1";
import Intro from "@/components/Intro";
import ZoomParallax from "@/components/ZoomParallax/index";
import HorizontalScrollParallax from "@/components/HorizontalScrollParallax/index";
import RevealParallax from "@/components/RevealParallax/index";
import TiltParallax from "@/components/TiltParallax/index";
import { useEffect } from "react";
import Lenis from 'lenis';

export default function Home() {

  useEffect( () => {
    const lenis = new Lenis()

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
  }, [])

  return (
    <main>
      <Intro />
      <ZoomParallax />
      <HorizontalScrollParallax />
      <RevealParallax />
      <TiltParallax />
      <Footer />
    </main>
  );
}
