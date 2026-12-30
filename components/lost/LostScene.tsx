"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { BodyWorld } from "./engine/physics/Bodies";
import { WindowManager } from "./engine/WindowManager";
import { pageUnit, SankEngine, type PhoneProfile } from "./scene/SankEngine";
import type { PageWords } from "./scene/page";

type Props = { words: PageWords; home: string; soundOn: string; soundOff: string; hint: string };

/**
 * Full-screen 404 tank. It sits over the plain 404 markup and only shows once
 * the first frame is drawn, so without WebGL2, with reduced motion or if
 * anything fails, visitors keep the static page.
 */
export default function LostScene({ words, home, soundOn, soundOff, hint }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<SankEngine | null>(null);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current!;
    const shared = canvasRef.current!;
    // the renderer is disposed with the effect, so every run gets its own canvas
    const canvas = document.createElement("canvas");
    canvas.className = "block h-full w-full";
    shared.parentElement!.insertBefore(canvas, shared);

    let disposed = false;
    let engine: SankEngine | null = null;
    // the window manager resizes its "window" element, so give it a detached one: the root stays CSS-sized
    const wm = new WindowManager(document.createElement("div"), root);
    wm.chromeH = 0;
    wm.phone = true; // "phone" for the window manager means: fill the screen
    wm.topInset = 0;
    wm.inset = { l: 0, r: 0, t: 0, b: 0 };
    const phone: PhoneProfile | null =
      Math.min(innerWidth, innerHeight) < 600 ? { unit: Math.max(0.25, Math.min(0.42, (Math.min(innerWidth, innerHeight) - 102) / 868)) } : null;
    const fit = () => {
      wm.setStage(root.clientWidth, root.clientHeight, 1, 0);
      wm.place(wm.defaultRect());
      wm.resetMotion();
    };

    let active = -1;
    let press: { x: number; y: number; onButton: boolean } | null = null;
    // dragging the empty space above the water shakes the tank, like moving the window
    let shake: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => {
      if (!engine || (e.target as HTMLElement).closest("a, button") || active !== -1) return;
      engine.pointerDown(e.clientX, e.clientY);
      const above = root.clientHeight - e.clientY > engine.fluid.levelAt(e.clientX) + 30;
      shake = !engine.grab && above ? { x: e.clientX - wm.shift.x, y: e.clientY - wm.shift.y } : null;
      press = { x: e.clientX, y: e.clientY, onButton: engine.grab?.body.spec.id === "cta" };
      active = e.pointerId;
      root.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!engine || (active !== -1 ? e.pointerId !== active : e.pointerType !== "mouse")) return;
      if (shake) {
        wm.shift = { x: e.clientX - shake.x, y: e.clientY - shake.y };
        root.style.cursor = "grabbing";
        return;
      }
      engine.pointerMove(e.clientX, e.clientY);
      if (!engine.grab) root.style.cursor = engine.isOverDigit(e.clientX, e.clientY) ? "grab" : "";
      else root.style.cursor = "grabbing";
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== active) return;
      active = -1;
      engine?.pointerUp();
      shake = null;
      root.style.cursor = "";
      // a tap on the floating button (not a drag) goes home
      if (press?.onButton && e.type === "pointerup" && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 8) location.assign(home);
      press = null;
    };

    fit();
    window.addEventListener("resize", fit);
    root.addEventListener("pointerdown", down);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerup", up);
    root.addEventListener("pointercancel", up);

    (async () => {
      await document.fonts.ready;
      await BodyWorld.init();
      if (disposed) return;
      const maxW = Math.max(innerWidth, screen.availWidth || 0, phone ? innerHeight : 0);
      const maxH = Math.max(innerHeight, screen.availHeight || 0, phone ? innerWidth : 0);
      const next = new SankEngine(wm, root, canvas, maxW, maxH, false, undefined, phone);
      next.words = words;
      next.audio.setMuted(true);
      await next.build();
      if (disposed) return;
      engine = engineRef.current = next;
      next.start();
      setReady(true);
    })().catch((err) => console.warn("404 scene unavailable, keeping the static page", err));

    return () => {
      disposed = true;
      window.removeEventListener("resize", fit);
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerup", up);
      root.removeEventListener("pointercancel", up);
      engine?.stop();
      engine?.renderer.renderer.dispose();
      const ac = engineRef.current?.audio.ctx;
      if (ac instanceof AudioContext) void ac.close();
      engineRef.current = null;
      canvas.remove();
    };
  }, [words, home]);

  const toggle = () => {
    const next = !muted;
    engineRef.current?.audio.setMuted(next);
    if (!next) engineRef.current?.audio.unlock();
    setMuted(next);
  };

  return (
    <div ref={rootRef} className={`lost-root fixed inset-0 z-[120] touch-none select-none overflow-hidden bg-bg ${ready ? "" : "pointer-events-none invisible"}`}>
      <canvas ref={canvasRef} className="hidden" />
      <a href={home} className="absolute left-5 top-4 z-10 grid h-8 w-8 place-items-center rounded-md bg-accent font-display text-base leading-none text-bg md:left-10" aria-label={words.cta}>AF</a>
      <p className="sr-only">{`${words.eyebrow}. ${words.title}. ${words.text}`}</p>
      <div className="absolute right-5 top-4 z-10 flex items-center gap-2 md:right-10">
        <button type="button" onClick={toggle} className="btn btn-ghost btn-sm" aria-pressed={!muted} aria-label={muted ? soundOn : soundOff}>
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <a href={home} className="btn btn-primary btn-sm">{words.cta}</a>
      </div>
      <p className="pointer-events-none absolute inset-x-0 bottom-3 z-10 px-5 text-center font-mono text-[0.75rem] uppercase tracking-[0.18em] text-zinc-400">{hint}</p>
    </div>
  );
}
