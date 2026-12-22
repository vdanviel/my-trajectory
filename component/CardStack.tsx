"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Confetti from "./Confetti";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "./ThemeContext";

type CardData = {
  id: string;
  kicker?: string;
  title?: string;
  subtitle?: string;
  text: string;
  avatar?: string;
  isIntro?: boolean;
  isFinal?: boolean;
};

const SWIPE_THRESHOLD = 90;

export default function CardStack() {
  const { strings } = useLanguage();
  const { primary, secondary, fontColor, textColor, companyImg, companyImgWidth, companyImgHeight } = useTheme();

  const cards: CardData[] = useMemo(
    () => [
      {
        id: "intro",
        kicker: "Victor Araújo",
        title: strings.title,
        text: strings.introParagraph,
        avatar: "/victor-introduce.png",
        isIntro: true,
      },
      {
        id: "senac",
        title: strings.card_senac_title,
        subtitle: "2020 - 2021",
        text: strings.card_senac_text,
        avatar: "/phases/first.png",
      },
      {
        id: "college",
        title: strings.card_college_title,
        subtitle: "2022 - 2023",
        text: strings.card_college_text,
        avatar: "/phases/college.png",
      },
      {
        id: "first-job",
        title: strings.card_first_job_title,
        subtitle: "2023 - 2024",
        text: strings.card_first_job_text,
        avatar: "/phases/first-programming-job.png",
      },
      {
        id: "intern",
        title: strings.card_intern_title,
        subtitle: "2024 - 2025",
        text: strings.card_intern_text,
        avatar: "/phases/interning.png",
      },
      {
        id: "second-job",
        title: strings.card_second_job_title,
        subtitle: "2025 - 2026",
        text: strings.card_second_job_text,
        avatar: "/phases/currently.png",
      },
    ],
    [strings]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [leaving, setLeaving] = useState<{ x: number; y: number } | null>(null);
  const [celebrate, setCelebrate] = useState(false);
  const pointerRef = useRef<{ id: number; startX: number; startY: number; dragging: boolean } | null>(null);
  const leaveTimer = useRef<number | null>(null);

  const finished = activeIndex >= cards.length;

  useEffect(() => {
    return () => {
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    };
  }, []);

  const dismiss = (directionX = 1, directionY = -0.2) => {
    if (leaving || finished) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitX = directionX * (window.innerWidth < 640 ? 520 : 760);
    const exitY = directionY * 220;
    const willFinish = activeIndex + 1 >= cards.length;

    const completeDismiss = () => {
      setActiveIndex((i) => i + 1);
      setLeaving(null);
      setDrag({ x: 0, y: 0, active: false });
      if (willFinish) setCelebrate(true);
    };

    if (reduce) {
      completeDismiss();
      return;
    }
    setLeaving({ x: exitX, y: exitY });
    leaveTimer.current = window.setTimeout(() => {
      completeDismiss();
      leaveTimer.current = null;
    }, 260);
  };

  const bringBack = () => {
    if (leaving || activeIndex === 0) return;
    setCelebrate(false);
    setActiveIndex((i) => Math.max(0, i - 1));
    setDrag({ x: 0, y: 0, active: false });
  };

  const restart = () => {
    if (leaving) return;
    setCelebrate(false);
    setActiveIndex(0);
    setDrag({ x: 0, y: 0, active: false });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (leaving || finished) return;
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("button,a,input,textarea,select")) return;
    pointerRef.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, dragging: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const p = pointerRef.current;
    if (!p || p.id !== e.pointerId || leaving) return;
    const dx = e.clientX - p.startX;
    const dy = e.clientY - p.startY;
    if (!p.dragging) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      // Prefer vertical scrolling when gesture is mostly vertical.
      if (Math.abs(dy) > Math.abs(dx) * 1.2) {
        pointerRef.current = null;
        return;
      }
      p.dragging = true;
    }
    if (p.dragging) {
      setDrag({ x: dx, y: dy, active: true });
    }
  };

  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const p = pointerRef.current;
    if (!p || p.id !== e.pointerId) return;
    const dx = e.clientX - p.startX;
    const dy = e.clientY - p.startY;
    const moved = Math.abs(dx) > 6 || Math.abs(dy) > 6;
    pointerRef.current = null;
    if (!moved) {
      setDrag({ x: 0, y: 0, active: false });
      dismiss(1, -0.15);
      return;
    }
    const distance = Math.hypot(dx, dy);
    if (distance > SWIPE_THRESHOLD) {
      const dirX = dx === 0 ? 1 : dx / Math.abs(dx);
      const dirY = dy / Math.max(Math.abs(dx), 1);
      setDrag({ x: 0, y: 0, active: false });
      dismiss(dirX, dirY * 0.35);
    } else {
      setDrag({ x: 0, y: 0, active: false });
    }
  };

  const onCardKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (finished) return;
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      dismiss(1, -0.15);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      dismiss(-1, -0.15);
    }
  };

  const visibleCards = cards.slice(activeIndex, activeIndex + 3);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 pb-10 pt-4 sm:px-6">
      {celebrate && <Confetti colors={[primary, secondary, fontColor, "#f59e0b", "#ffffff"]} />}

      {!finished && (
        <p className="mb-4 text-center text-sm font-medium tracking-wide" style={{ color: fontColor }}>
          {strings.drag_hint}
        </p>
      )}

      <div className="relative w-full max-w-[760px]" style={{ minHeight: "min(72vh, 720px)" }}>
        {!finished ? (
          <div className="relative h-full w-full" style={{ minHeight: "min(72vh, 720px)" }}>
            {visibleCards
              .map((card, offset) => {
                const index = activeIndex + offset;
                const isFront = offset === 0;
                const stackOffsetX = offset * 14;
                const stackOffsetY = offset * 14;
                const scale = 1 - offset * 0.035;
                const rotate = offset === 0 ? 0 : offset === 1 ? 2 : 3.5;
                const baseTransform = `translate(${stackOffsetX}px, ${stackOffsetY}px) scale(${scale}) rotate(${rotate}deg)`;
                const isLeaving = isFront && leaving;

                const transform = isFront
                  ? isLeaving
                    ? `translate(${leaving.x}px, ${leaving.y}px) rotate(${leaving.x * 0.04}deg)`
                    : `translate(${drag.x}px, ${drag.y}px) rotate(${drag.x * 0.05}deg)`
                  : baseTransform;

                const transition = isFront
                  ? drag.active
                    ? "none"
                    : "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease"
                  : "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease";

                return (
                  <div
                    key={card.id}
                    className="absolute inset-0 flex"
                    style={{
                      zIndex: 30 - offset,
                      transform,
                      transition,
                      opacity: isLeaving ? 0 : offset === 0 ? 1 : 1 - offset * 0.28,
                      pointerEvents: isFront ? "auto" : "none",
                    }}
                  >
                    <article
                      role={isFront ? "button" : undefined}
                      tabIndex={isFront ? 0 : -1}
                      aria-label={isFront ? `${card.title || ""} ${card.subtitle || ""}. ${strings.drag_hint}` : undefined}
                      onPointerDown={isFront ? onPointerDown : undefined}
                      onPointerMove={isFront ? onPointerMove : undefined}
                      onPointerUp={isFront ? onPointerEnd : undefined}
                      onPointerCancel={isFront ? onPointerEnd : undefined}
                      onKeyDown={isFront ? onCardKeyDown : undefined}
                      className="relative flex w-full select-none flex-col overflow-hidden rounded-[28px] p-5 outline-none focus-visible:ring-4 sm:p-7"
                      style={{
                        backgroundColor: primary,
                        color: textColor,
                        cursor: isFront ? (drag.active ? "grabbing" : "grab") : "default",
                        touchAction: "pan-y",
                        overscrollBehavior: "contain",
                        // @ts-expect-error custom ring color via CSS variable
                        "--tw-ring-color": secondary,
                      }}
                    >
                      {card.isIntro ? (
                        <div className="relative flex flex-1 flex-col justify-center gap-6 sm:gap-7">
                          <div className="flex flex-col items-center gap-5 text-center">
                            {card.avatar && (
                              <Image
                                src={card.avatar}
                                alt={strings.title.includes("trajetória") ? "Foto de Victor Araújo" : "Photo of Victor Araújo"}
                                width={260}
                                height={320}
                                className="h-auto w-[180px] shrink-0 object-contain sm:w-[230px]"
                                priority={index === 0}
                              />
                            )}

                            <div className="min-w-0">
                              {card.kicker && (
                                <p className="mb-3 text-sm font-semibold tracking-[0.08em]" style={{ color: secondary }}>
                                  {card.kicker}
                                </p>
                              )}
                              {card.title && (
                                <h2
                                  className="text-balance text-5xl font-normal leading-[0.95] tracking-tight sm:text-6xl"
                                  style={{ color: secondary, fontFamily: "var(--font-display), Georgia, serif" }}
                                >
                                  {card.title}
                                </h2>
                              )}
                            </div>
                          </div>

                          <div className="mx-auto h-px w-full max-w-[520px]" style={{ backgroundColor: `color-mix(in srgb, ${secondary}, transparent 75%)` }} />
                        </div>
                      ) : (
                        <div className="relative flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            {card.kicker && (
                              <p className="mb-2 text-sm font-medium tracking-wide opacity-80" style={{ color: secondary }}>
                                {card.kicker}
                              </p>
                            )}
                            {card.title && (
                              <h2
                                className="text-balance text-3xl font-normal leading-tight sm:text-4xl"
                                style={{ color: secondary, fontFamily: "var(--font-display), Georgia, serif" }}
                              >
                                {card.title}
                              </h2>
                            )}
                            {card.subtitle && (
                              <p className="mt-2 text-base font-medium tracking-wide opacity-80 sm:text-lg" style={{ color: secondary }}>
                                {card.subtitle}
                              </p>
                            )}
                          </div>

                          {card.avatar && (
                            <div
                              className="shrink-0 rounded-full border-[3px] bg-white p-2"
                              style={{ borderColor: secondary }}
                            >
                              <Image
                                src={card.avatar}
                                alt={strings.title.includes("trajetória") ? `Ilustração da fase ${card.subtitle ?? ""}` : `Illustration for ${card.subtitle ?? "this phase"}`}
                                width={160}
                                height={160}
                                className="h-[124px] w-[124px] rounded-full object-contain sm:h-[156px] sm:w-[156px]"
                                priority={index === 0}
                              />
                            </div>
                          )}
                        </div>
                      )}

                      <div className={`relative min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1 ${card.isIntro ? "mt-2" : "mt-5"}`}>
                        <p
                          className={`max-w-none ${card.isFinal ? "mt-4 text-center text-2xl font-semibold leading-snug sm:text-3xl" : card.isIntro ? "mx-auto max-w-[620px] text-center text-[20px] leading-8 sm:text-[22px] sm:leading-9" : "text-[22px] leading-8"}`}
                          style={{ color: card.isFinal ? secondary : textColor }}
                        >
                          {card.text}
                        </p>
                      </div>

                      {card.isFinal && (
                        <div className="relative mt-6 flex items-center justify-end border-t pt-4 text-sm" style={{ borderColor: `color-mix(in srgb, ${secondary}, transparent 80%)`, color: secondary }}>
                          <span aria-hidden="true" className="opacity-80">✨</span>
                        </div>
                      )}
                    </article>
                  </div>
                );
              })
              .reverse()}
          </div>
        ) : (
          <div
            className="flex min-h-[min(72vh,720px)] w-full flex-col items-center justify-center rounded-[28px] p-8 text-center sm:p-10"
            style={{
              backgroundColor: primary,
            }}
          >
            <p className="mb-3 text-sm font-medium tracking-wide" style={{ color: secondary }}>
              {strings.line_now}
            </p>
            <h2 className="text-balance text-4xl font-normal sm:text-5xl" style={{ color: secondary, fontFamily: "var(--font-display), Georgia, serif" }}>
              {strings.final_kicker}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 sm:text-xl" style={{ color: textColor }}>
              {strings.current_step}
            </p>

            <div className="mt-8 flex items-center justify-center rounded-3xl bg-white/70 p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={companyImg || "/no-preview.png"}
                alt={strings.company_alt}
                width={companyImgWidth}
                height={companyImgHeight}
                className="h-auto max-h-[180px] w-auto max-w-[min(280px,70vw)] object-contain"
              />
            </div>

            <div className="mt-8 flex flex-col items-center gap-2 text-base">
              <a className="font-semibold underline decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-4 rounded-sm" style={{ color: fontColor, ["--tw-ring-color" as string]: secondary }} target="_blank" rel="noopener noreferrer" href="https://wa.me/5511997817780">
                (11) 99781-7780
              </a>
              <p className="font-semibold" style={{ color: fontColor }}>victordn.araujo@gmail.com</p>
              <a className="font-semibold underline decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-4 rounded-sm break-all sm:break-normal" style={{ color: fontColor, ["--tw-ring-color" as string]: secondary }} target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/vdanviel/">
                linkedin.com/in/vdanviel
              </a>
            </div>

            <button
              type="button"
              onClick={restart}
              className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4"
              style={{ backgroundColor: secondary, color: "#ffffff", ["--tw-ring-color" as string]: primary }}
            >
              {strings.restart}
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 flex w-full max-w-[760px] items-center justify-between gap-3">
        <button
          type="button"
          onClick={bringBack}
          disabled={activeIndex === 0 || !!leaving}
          className="inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2.5 text-sm font-semibold transition-opacity focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-40"
          style={{ borderColor: secondary, color: secondary, backgroundColor: "rgba(255,255,255,0.45)", ["--tw-ring-color" as string]: primary }}
        >
          {strings.previous_card}
        </button>

        <div />

        <button
          type="button"
          onClick={() => dismiss(1, -0.15)}
          disabled={finished || !!leaving}
          className="inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-40"
          style={{ backgroundColor: secondary, color: "#ffffff", ["--tw-ring-color" as string]: primary }}
        >
          {strings.next_card}
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {finished ? strings.current_step : strings.drag_hint}
      </p>
    </div>
  );
}