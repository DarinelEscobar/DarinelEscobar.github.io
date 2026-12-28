import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Expand, Minimize, Play, ZoomIn, ZoomOut } from "lucide-react";
import { useSwipeable } from "react-swipeable";
import { usePortfolioContent } from "@/lib/portfolioContent";
import type { ProjectMedia } from "@/content/portfolio/types";
import { getAssetImage } from "./utils";

const control = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]";

function MediaGallery({ media }: { media: ProjectMedia[] }) {
  const { ui: { projects }, language } = usePortfolioContent();
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const current = media[index];
  const description = current.description || projects.multimediaMaterialLabel;
  const multiple = media.length > 1;
  const isVideo = current.type === "video";
  const spanish = language === "es";

  function move(delta: number) {
    setZoomed(false);
    setIndex(previous => (previous + delta + media.length) % media.length);
  }

  const swipe = useSwipeable({
    delta: 50,
    onSwipedLeft: () => move(1),
    onSwipedRight: () => move(-1),
    trackTouch: multiple && !zoomed && !isVideo,
  });

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!multiple || event.target instanceof HTMLVideoElement || event.altKey || event.metaKey) return;
    if (zoomed && event.target instanceof HTMLDivElement) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  }

  useEffect(() => {
    const row = strip.current;
    const thumb = row?.children[index];
    if (!row || !(thumb instanceof HTMLElement)) return;
    if (row.contains(document.activeElement)) thumb.focus({ preventScroll: true });
    const left = thumb.offsetLeft;
    const right = left + thumb.offsetWidth;
    if (left < row.scrollLeft) row.scrollLeft = left;
    if (right > row.scrollLeft + row.clientWidth) row.scrollLeft = right - row.clientWidth;
  }, [index]);

  const content = isVideo ? (
    <video
      key={current.url}
      controls
      playsInline
      preload="none"
      poster={current.poster ? getAssetImage(current.poster) : undefined}
      aria-label={description}
      className="h-full w-full object-contain"
    >
      <source src={import.meta.env.BASE_URL + current.url} type="video/mp4" />
      {current.captions && (
        <track kind="captions" src={import.meta.env.BASE_URL + current.captions} srcLang="es" label="Español" default={spanish} />
      )}
      {current.subtitles && (
        <track kind="subtitles" src={import.meta.env.BASE_URL + current.subtitles} srcLang="en" label="English" default={!spanish} />
      )}
      <a href={import.meta.env.BASE_URL + current.url}>{spanish ? "Abrir video" : "Open video"}</a>
    </video>
  ) : (
    <img
      src={getAssetImage(current.url)}
      alt={description}
      className={zoomed ? "m-auto h-[200%] w-auto max-w-none shrink-0" : "h-full w-full object-contain"}
    />
  );

  const counter = <span className="shrink-0 font-bold tabular-nums">{index + 1} / {media.length}</span>;
  const previous = (
    <button type="button" className={control} aria-label={projects.previousImageLabel} onClick={() => move(-1)}>
      <ChevronLeft size={20} aria-hidden="true" />
    </button>
  );
  const next = (
    <button type="button" className={control} aria-label={projects.nextImageLabel} onClick={() => move(1)}>
      <ChevronRight size={20} aria-hidden="true" />
    </button>
  );

  return (
    <section className="min-w-0" aria-label={projects.multimediaMaterialLabel} onKeyDown={handleKeyDown}>
      <div {...(!expanded && swipe)} className="relative aspect-video overflow-hidden rounded-xl bg-black/5 dark:bg-white/5">
        {!expanded && content}
        <button
          type="button"
          aria-label={spanish ? "Ampliar contenido" : "Expand media"}
          aria-haspopup="dialog"
          onClick={() => {
            setExpanded(true);
            viewer.current?.showModal();
            closeRef.current?.focus();
          }}
          className={isVideo ? "absolute right-2 top-2" : "group absolute inset-0 flex cursor-zoom-in justify-end p-2 focus-visible:outline-offset-[-4px]"}
        >
          <span className={control + " group-hover:text-[var(--accent-ink)]"}>
            <Expand size={18} aria-hidden="true" />
          </span>
        </button>
      </div>

      <div aria-live="polite" aria-atomic="true" className="mt-3 flex items-baseline gap-3 text-sm leading-relaxed text-[var(--muted-ink)]">
        {multiple && counter}
        <p>{description}</p>
      </div>
      {multiple && (
        <div className="mt-3 flex items-center justify-between gap-1 sm:gap-4">
          {previous}
          <div ref={strip} className="relative flex gap-1 overflow-x-auto py-1 sm:gap-2">
            {media.map((item, i) => {
              const preview = item.type === "video" ? item.poster : item.url;
              return (
                <button
                  key={item.url}
                  type="button"
                  aria-pressed={index === i}
                  aria-label={item.description || projects.multimediaMaterialLabel + " " + (i + 1)}
                  onClick={() => setIndex(i)}
                  className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border-2 border-transparent bg-black/5 hover:border-[var(--muted-ink)] focus-visible:outline-offset-[-4px] aria-pressed:border-[var(--accent-mark)] sm:h-14 sm:w-20"
                >
                  {preview && <img src={getAssetImage(preview)} alt="" loading="lazy" className="h-full w-full object-cover" />}
                  {item.type === "video" && (
                    <span className="absolute inset-0 grid place-items-center bg-black/40 text-white">
                      <Play size={16} fill="currentColor" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {next}
        </div>
      )}

      <dialog
        ref={viewer}
        aria-label={projects.multimediaMaterialLabel}
        onCancel={event => event.stopPropagation()}
        onClose={() => {
          setExpanded(false);
          setZoomed(false);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none flex-col gap-3 bg-[#161714] p-3 text-white open:flex sm:p-5"
      >
        <div className="flex items-center gap-3">
          <p aria-live="polite" className="mr-auto max-h-20 overflow-auto text-sm leading-relaxed">{description}</p>
          {!isVideo && (
            <button
              type="button"
              className={control}
              aria-label={zoomed ? (spanish ? "Reducir imagen" : "Zoom out") : (spanish ? "Acercar imagen" : "Zoom in")}
              aria-pressed={zoomed}
              onClick={() => setZoomed(!zoomed)}
            >
              {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
            </button>
          )}
          <button
            type="button"
            className={control}
            ref={closeRef}
            aria-label={spanish ? "Cerrar vista ampliada" : "Close expanded view"}
            onClick={() => viewer.current?.close()}
          >
            <Minimize size={20} aria-hidden="true" />
          </button>
        </div>
        <div {...(expanded && swipe)} tabIndex={zoomed ? 0 : undefined} className="flex min-h-0 flex-1 overflow-auto overscroll-contain">
          {expanded && content}
        </div>
        {multiple && <div className="flex items-center justify-center gap-6 text-sm">{previous}{counter}{next}</div>}
      </dialog>
    </section>
  );
}

export default MediaGallery;
