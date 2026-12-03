"use client";

import { CinematicFooter } from "@/components/ui/motion-footer";

export default function Demo() {
  return (
    <div className="relative w-full bg-black min-h-screen font-sans selection:bg-white selection:text-black overflow-x-hidden">
      {/* 
        MAIN CONTENT AREA 
        We use a high z-index and minimum height to allow the user 
        to scroll down and reveal the footer securely underneath.
      */}
      <main className="relative z-10 w-full min-h-[120vh] bg-black flex flex-col items-center justify-center text-white border-b border-zinc-800 shadow-2xl">
        <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] text-zinc-400 mb-8 uppercase text-center px-4">
          Scroll down to reveal
        </h1>
        
        <div className="w-[1px] h-32 bg-gradient-to-b from-zinc-400 to-transparent" />
      </main>

      {/* The Cinematic Footer is injected here */}
      <CinematicFooter />
    </div>
  );
}
