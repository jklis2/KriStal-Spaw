"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PiCaretLeft, PiCaretRight, PiMinus, PiPlus, PiTextAlignLeft, PiX } from "react-icons/pi";
import type { GalleryItem } from "@/consts/galleryItems";
import { useModalDialog } from "@/hooks/useModalDialog";

interface GalleryViewerProps {
  items: GalleryItem[];
  startId: number;
  onClose: () => void;
}

type LoadStatus = "loaded" | "error";

const EXIT_MS = 220;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;
const TAP_TOLERANCE = 6;
const SWIPE_VELOCITY = 0.4; // px per ms

const wrap = (index: number, length: number) => ((index % length) + length) % length;

/** True when a tap landed on the empty area around a contained photo. */
function isOutsidePhoto(stage: HTMLElement, x: number, y: number) {
  const image = stage.querySelector<HTMLImageElement>("[data-current] img");
  if (!image?.naturalWidth) return false;
  const box = image.getBoundingClientRect();
  const scale = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
  return (
    Math.abs(x - (box.left + box.width / 2)) > (image.naturalWidth * scale) / 2 ||
    Math.abs(y - (box.top + box.height / 2)) > (image.naturalHeight * scale) / 2
  );
}

export default function GalleryViewer({ items, startId, onClose }: GalleryViewerProps) {
  // The slider runs through every project: after the last photo of one comes the first of the next.
  const slides = useMemo(
    () => items.flatMap((project) => project.images.map((src, index) => ({ src, index, project }))),
    [items]
  );

  // The position is unbounded, so slides keep their direction when the gallery wraps around.
  const [position, setPosition] = useState(() => slides.findIndex(({ project }) => project.id === startId));
  const [showDescription, setShowDescription] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [statuses, setStatuses] = useState<Record<string, LoadStatus>>({});

  const { close, dialogProps } = useModalDialog(onClose, EXIT_MS);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLUListElement>(null);
  const swipe = useRef<{ id: number; x: number; y: number; time: number } | null>(null);
  const pan = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);

  const slideAt = (at: number) => slides[wrap(at, slides.length)];
  const current = slideAt(position);
  const { project, index } = current;
  const total = project.images.length;

  const goTo = useCallback((next: number | ((value: number) => number)) => {
    setZoom(1);
    setPosition(next);
  }, []);
  const showPrevious = useCallback(() => goTo((value) => value - 1), [goTo]);
  const showNext = useCallback(() => goTo((value) => value + 1), [goTo]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showNext, showPrevious]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
  }, [zoom, position]);

  useEffect(() => {
    const list = thumbsRef.current;
    const thumb = list?.children[index] as HTMLElement | undefined;
    if (list && thumb) list.scrollTo({ left: thumb.offsetLeft - (list.clientWidth - thumb.clientWidth) / 2 });
  }, [index, project.id]);

  const setStatus = (src: string, status: LoadStatus) =>
    setStatuses((previous) => (previous[src] === status ? previous : { ...previous, [src]: status }));

  const startSwipe = (event: React.PointerEvent<HTMLDivElement>) => {
    if (zoom > 1 || !event.isPrimary || event.button !== 0) return;
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "";
  };

  const moveSwipe = (event: React.PointerEvent<HTMLDivElement>) => {
    if (swipe.current?.id !== event.pointerId) return;
    event.currentTarget.style.setProperty("--drag", `${event.clientX - swipe.current.x}px`);
  };

  const endSwipe = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = swipe.current;
    if (start?.id !== event.pointerId) return;
    const stage = event.currentTarget;
    swipe.current = null;
    delete stage.dataset.dragging;
    stage.style.removeProperty("--drag");
    if (event.type === "pointercancel") return;

    const distance = event.clientX - start.x;
    const speed = Math.abs(distance) / Math.max(1, event.timeStamp - start.time);
    const isTap = Math.hypot(distance, event.clientY - start.y) < TAP_TOLERANCE;

    if (isTap) {
      if (isOutsidePhoto(stage, event.clientX, event.clientY)) close();
    } else if (Math.abs(distance) > stage.clientWidth * 0.18 || (speed > SWIPE_VELOCITY && Math.abs(distance) > 24)) {
      if (distance > 0) showPrevious();
      else showNext();
    }
  };

  // Touch pans a zoomed photo with native scrolling; the mouse drags it.
  const startPan = (event: React.PointerEvent<HTMLDivElement>) => {
    if (zoom === 1 || event.pointerType === "touch" || event.button !== 0) return;
    const { scrollLeft: left, scrollTop: top } = event.currentTarget;
    pan.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left, top };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const movePan = (event: React.PointerEvent<HTMLDivElement>) => {
    const origin = pan.current;
    if (origin?.id !== event.pointerId) return;
    event.currentTarget.scrollLeft = origin.left - (event.clientX - origin.x);
    event.currentTarget.scrollTop = origin.top - (event.clientY - origin.y);
  };

  const endPan = () => { pan.current = null; };

  return (
    <dialog {...dialogProps} className="sheet viewer tone-deep !bg-bg" aria-labelledby="viewer-title">
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center gap-1 px-3 sm:px-5">
          <p className="mr-auto pl-2 font-display text-2xl font-bold tabular-nums" aria-hidden="true">
            {index + 1} / {total}
          </p>
          <p className="sr-only" role="status">Zdjęcie {index + 1} z {total}: {project.imageAlt}</p>

          <button
            type="button"
            onClick={() => setShowDescription((visible) => !visible)}
            aria-expanded={showDescription}
            aria-controls="viewer-description"
            className={`viewer-btn ${showDescription ? "bg-surface" : ""}`}
          >
            <PiTextAlignLeft className="text-lg" aria-hidden="true" />
            {showDescription ? "Ukryj opis" : "Pokaż opis"}
          </button>
          <div role="group" aria-label="Powiększenie zdjęcia" className="flex items-center">
            <button
              type="button"
              onClick={() => setZoom((value) => Math.max(1, value - ZOOM_STEP))}
              disabled={zoom === 1}
              aria-label="Pomniejsz zdjęcie"
              className="viewer-btn text-lg"
            >
              <PiMinus aria-hidden="true" />
            </button>
            <span className="hidden w-11 text-center text-sm tabular-nums text-muted sm:block" role="status">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((value) => Math.min(MAX_ZOOM, value + ZOOM_STEP))}
              disabled={zoom === MAX_ZOOM}
              aria-label="Powiększ zdjęcie"
              className="viewer-btn text-lg"
            >
              <PiPlus aria-hidden="true" />
            </button>
          </div>
          <button type="button" onClick={close} aria-label="Zamknij podgląd zdjęcia" className="viewer-btn text-2xl">
            <PiX aria-hidden="true" />
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <div
            ref={stageRef}
            className="absolute inset-0 touch-pinch-zoom select-none overflow-hidden md:mx-20"
            onPointerDown={startSwipe}
            onPointerMove={moveSwipe}
            onPointerUp={endSwipe}
            onPointerCancel={endSwipe}
          >
            {[position - 1, position, position + 1].map((at) => {
              const slide = slideAt(at);
              const isCurrent = at === position;
              const slideZoom = isCurrent ? zoom : 1;
              const status = statuses[slide.src];
              // Neighbours wait, so they never compete with the current photo.
              const shouldRender = isCurrent || status || statuses[current.src];

              return (
                <div
                  key={at}
                  data-current={isCurrent ? "" : undefined}
                  className="viewer-slide"
                  style={{ "--offset": at - position } as React.CSSProperties}
                  aria-hidden={!isCurrent}
                >
                  <div
                    ref={isCurrent ? viewportRef : undefined}
                    className={`h-full w-full ${slideZoom > 1 ? "no-scrollbar cursor-grab touch-pan-x touch-pan-y overflow-auto overscroll-contain active:cursor-grabbing" : "overflow-hidden"}`}
                    onPointerDown={startPan}
                    onPointerMove={movePan}
                    onPointerUp={endPan}
                    onPointerCancel={endPan}
                  >
                    <div className="relative" style={{ width: `${slideZoom * 100}%`, height: `${slideZoom * 100}%` }}>
                      {!status && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-brass" aria-hidden="true" />
                          {isCurrent && <span className="sr-only" role="status">Ładowanie zdjęcia…</span>}
                        </div>
                      )}
                      {status === "error" && (
                        <p className="absolute inset-0 flex items-center justify-center px-8 text-center text-muted" role="status">
                          Nie udało się załadować zdjęcia. Spróbuj przejść do kolejnego.
                        </p>
                      )}
                      {shouldRender && (
                        <Image
                          src={slide.src}
                          alt={slide.project.imageAlt}
                          fill
                          sizes="100vw"
                          quality={85}
                          loading="eager"
                          fetchPriority={isCurrent ? "high" : "low"}
                          decoding="async"
                          draggable={false}
                          onLoad={() => setStatus(slide.src, "loaded")}
                          onError={() => setStatus(slide.src, "error")}
                          className={`object-contain transition-opacity duration-300 ${status === "loaded" ? "" : "opacity-0"}`}
                        />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={showPrevious}
            aria-label="Poprzednie zdjęcie"
            className="viewer-btn absolute left-4 top-1/2 hidden h-24 -translate-y-1/2 text-3xl md:inline-flex"
          >
            <PiCaretLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Następne zdjęcie"
            className="viewer-btn absolute right-4 top-1/2 hidden h-24 -translate-y-1/2 text-3xl md:inline-flex"
          >
            <PiCaretRight aria-hidden="true" />
          </button>

          <div
            id="viewer-description"
            inert={!showDescription}
            className={`absolute inset-x-0 bottom-0 max-h-[70%] overflow-y-auto bg-surface px-5 py-5 transition-[transform,opacity,visibility] duration-[400ms] ease-gate md:inset-x-auto md:bottom-4 md:left-20 md:max-w-lg md:rounded-profile md:px-7 md:py-6 ${showDescription ? "" : "invisible translate-y-6 opacity-0"}`}
          >
            <p className="text-sm text-muted">{project.category}</p>
            <p className="mt-1.5 leading-relaxed">{project.title}</p>
          </div>
        </div>

        <div className="shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-5 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6">
          <h2 id="viewer-title" className="truncate px-2 font-sans text-base font-semibold">{project.imageAlt}</h2>
          <div className="mt-2 flex items-center gap-1 md:mt-0">
            <button type="button" onClick={showPrevious} aria-label="Poprzednie zdjęcie" className="viewer-btn h-14 shrink-0 text-2xl md:hidden">
              <PiCaretLeft aria-hidden="true" />
            </button>
            <ul ref={thumbsRef} aria-label="Zdjęcia projektu" className="no-scrollbar relative flex min-w-0 flex-1 gap-1.5 overflow-x-auto py-1 md:max-w-[50vw]">
              {project.images.map((src, thumbIndex) => (
                <li key={src} className="shrink-0 first:ml-auto last:mr-auto">
                  <button
                    type="button"
                    onClick={() => goTo(position + thumbIndex - index)}
                    aria-label={`Zdjęcie ${thumbIndex + 1}`}
                    aria-current={thumbIndex === index ? "true" : undefined}
                    className={`relative block h-14 w-14 overflow-hidden border-b-4 transition-[opacity,border-color] duration-300 hover:opacity-100 ${thumbIndex === index ? "border-brass" : "border-transparent opacity-55"}`}
                  >
                    <Image src={src} alt="" fill sizes="96px" quality={60} className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={showNext} aria-label="Następne zdjęcie" className="viewer-btn h-14 shrink-0 text-2xl md:hidden">
              <PiCaretRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
