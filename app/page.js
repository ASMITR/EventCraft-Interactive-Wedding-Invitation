"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";

const EventsScratch = dynamic(() => import("../sections/EventsScratch"), { ssr: false });
const Gallery       = dynamic(() => import("../sections/Gallery"),       { ssr: false });
const Venue         = dynamic(() => import("../sections/Venue"),         { ssr: false });
const Footer        = dynamic(() => import("../sections/Footer"),        { ssr: false });
const Countdown     = dynamic(() => import("../components/Countdown"),   { ssr: false });
const MusicPlayer   = dynamic(() => import("../components/MusicPlayer"), { ssr: false });
const Particles     = dynamic(() => import("../components/Particles"),   { ssr: false });

const Divider = () => <div className="section-divider mx-6 md:mx-20" />;

export default function Home() {
  const [opened, setOpened] = useState(false);
  const handleOpen = useCallback(() => setOpened(true), []);

  return (
    <main className="relative min-h-screen pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <Particles />
      {opened && <Navbar />}
      <Hero onOpen={handleOpen} />
      {opened && (
        <>
          <Divider />
          <EventsScratch />
          <Countdown />
          <Divider />
          <Gallery />
          <Divider />
          <Venue />
          <Footer />
        </>
      )}
      <MusicPlayer autoPlay={opened} />
    </main>
  );
}
