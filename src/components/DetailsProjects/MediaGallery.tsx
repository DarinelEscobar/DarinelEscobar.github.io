import { useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Expand, Minimize, Play, ZoomIn, ZoomOut } from "lucide-react";
import { useSwipeable } from "react-swipeable";
import { usePortfolioContent } from "@/lib/portfolioContent";
import type { ProjectMedia } from "@/content/portfolio/types";
import { getAssetImage, getThumbnail } from "@/lib/assetImages";
import "./media-gallery.css";

const control = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]";

function MediaGallery({ media }: { media: ProjectMedia[] }) {
  const { ui: { projects }, language } = usePortfolioContent();
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const gallery = useRef<HTMLElement>(null);
  const displayed = useRef(0);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const current = media[index];
  const description = current.description || projects.multimediaMaterialLabel;
  const multiple = media.length > 1;
  const isVideo = current.type === "video";
  const spanish = language === "es";
  const ratio = ratios[current.url];
  const scale = zoomed ? 200 : 100;
  const portrait = !isVideo && ratio < 1;

  // Thumbnails usually decode first, so the right layout is ready before selection.
  function measure(url: string, image: HTMLImageElement, thumbnail = false) {
    if (!image.naturalHeight) return;
    const ratio = image.naturalWidth / image.naturalHeight;
    // The full image corrects any rounding from the smaller thumbnail before zooming.
    setRatios(values => {
      if (values[url] === ratio || (thumbnail && values[url])) return values;
      return { ...values, [url]: ratio };
    });
  }

  function startPress(event: PointerEvent<HTMLButtonElement>) {
    pointerStart.current = event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
  }

  function toggleViewer(event: MouseEvent<HTMLButtonElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    // Native keyboard activation has no pointer coordinates. Don't toggle after a swipe or pan.
    if (event.detail && (!start || Math.hypot(start.x - event.clientX, start.y - event.clientY) > 8)) return;
    if (expanded) {
      viewer.current?.close();
    } else {
      setExpanded(true);
      viewer.current?.showModal();
      closeRef.current?.focus();
    }
  }

  const press = {
    onPointerDown: startPress,
    onPointerCancel: () => { pointerStart.current = null; },
    onClick: toggleViewer,
  };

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
    if (zoomed) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  }

  useLayoutEffect(() => {
    if (expanded || (!ratio && !isVideo)) return;
    // Keep the image and controls in reach when a tall screenshot replaces a wide one.
    const panel = gallery.current;
    if (panel && displayed.current !== index) {
      displayed.current = index;
      const { top, bottom } = panel.getBoundingClientRect();
      if (top < 56 || bottom > window.innerHeight - 12) panel.scrollIntoView({ block: "center" });
    }
    const row = strip.current;
    const thumb = row?.children[index];
    if (!row || !(thumb instanceof HTMLElement)) return;
    if (row.contains(document.activeElement)) thumb.focus({ preventScroll: true });
    const top = thumb.offsetTop;
    const bottom = top + thumb.offsetHeight;
    if (top < row.scrollTop) row.scrollTop = top;
    if (bottom > row.scrollTop + row.clientHeight) row.scrollTop = bottom - row.clientHeight;
    const left = thumb.offsetLeft;
    const right = left + thumb.offsetWidth;
    if (left < row.scrollLeft) row.scrollLeft = left;
    if (right > row.scrollLeft + row.clientWidth) row.scrollLeft = right - row.clientWidth;
  }, [index, ratio, isVideo, expanded]);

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
      key={current.url}
      src={getAssetImage(current.url)}
      draggable={false}
      onLoad={event => measure(current.url, event.currentTarget)}
      alt={description}
      className="gallery-image"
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
    <section ref={gallery} className="media-gallery" aria-label={projects.multimediaMaterialLabel} onKeyDown={handleKeyDown}>
      <div className={portrait ? "gallery-content portrait-media" : "gallery-content"}>
        <div {...(!expanded && swipe)} className={portrait ? "gallery-stage" : "gallery-stage aspect-video"}>
          {(!expanded || !isVideo) && content}
          <button
            type="button"
            aria-label={spanish ? "Ampliar contenido" : "Expand media"}
            aria-haspopup="dialog"
            {...press}
            className={isVideo ? "absolute right-2 top-2" : "gallery-expand group"}
          >
            <span className={control + " group-hover:text-[var(--accent-ink)]"}>
              <Expand size={18} aria-hidden="true" />
            </span>
          </button>
        </div>
        {multiple && (
          <div ref={strip} className="gallery-thumbs">
            {media.map((item, i) => {
              const preview = item.type === "video" ? item.poster : item.url;
              return (
                <button
                  key={item.url}
                  type="button"
                  aria-pressed={index === i}
                  aria-label={item.description || projects.multimediaMaterialLabel + " " + (i + 1)}
                  onClick={() => setIndex(i)}
                  className="gallery-thumb"
                >
                  {preview && (
                    <img
                      src={getThumbnail(preview)}
                      alt=""
                      loading="lazy"
                      onLoad={event => measure(preview, event.currentTarget, true)}
                    />
                  )}
                  {item.type === "video" && (
                    <span className="absolute inset-0 grid place-items-center bg-black/40 text-white">
                      <Play size={16} fill="currentColor" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div className="gallery-footer mt-3 flex items-center gap-4">
        {multiple && previous}
        <div aria-live="polite" aria-atomic="true" className="flex flex-1 items-baseline gap-2 text-sm leading-relaxed text-[var(--muted-ink)] sm:gap-3">
          {multiple && counter}
          <p>{description}</p>
        </div>
        {multiple && next}
      </div>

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
        <div {...(expanded && swipe)} className="gallery-viewport flex min-h-0 flex-1 overflow-auto overscroll-contain">
          {expanded && (isVideo ? content : (
            <button
              type="button"
              aria-label={projects.returnToProjectLabel}
              className="gallery-minimize"
              style={{ width: ratio ? `min(${scale}cqw, ${scale * ratio}cqh)` : "100%" }}
              {...press}
            >
              {content}
            </button>
          ))}
        </div>
        {multiple && <div className="flex items-center justify-center gap-6 text-sm">{previous}{counter}{next}</div>}
      </dialog>
    </section>
  );
}

export default MediaGallery;
