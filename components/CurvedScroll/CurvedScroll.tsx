import { useEffect, useRef } from "react";

const CURVED_SCROLL_CONFIG = {
  radius: 28,
  stroke: 5,
  inset: 6,
  trail: 20,
  thumb: 72,
};

const CurvedScroll = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const trackRef = useRef<SVGPathElement | null>(null);
  const thumbRef = useRef<SVGPathElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const trackLengthRef = useRef(0);
  const maxOffsetRef = useRef(0);

  useEffect(() => {
    const html = document.documentElement;
    const desktopQuery = window.matchMedia("(min-width: 769px)");
    let isEnabled = false;

    const enableCurvedScroll = () => {
      if (isEnabled) {
        return;
      }
      isEnabled = true;
      html.classList.add("has-curved-scroll");
    };

    const disableCurvedScroll = () => {
      if (!isEnabled) {
        return;
      }
      isEnabled = false;
      html.classList.remove("has-curved-scroll");
    };

    const syncPath = () => {
      const svg = svgRef.current;
      const track = trackRef.current;
      const thumb = thumbRef.current;

      if (!isEnabled || !svg || !track || !thumb) {
        return;
      }

      const {
        radius,
        stroke,
        inset,
        trail,
        thumb: thumbSize,
      } = CURVED_SCROLL_CONFIG;
      const viewportHeight = Math.max(window.innerHeight - 28, 240);
      const mid = radius;
      const innerRadius = Math.max(0, radius - (inset + stroke * 0.5));
      const padTop = inset + stroke * 0.5;
      const padLeft = radius * 2 - padTop;
      const bottomY = viewportHeight - (inset + stroke * 0.5);
      const bottomArcY = viewportHeight - (inset + stroke * 0.5 + innerRadius);

      svg.setAttribute("viewBox", `0 0 ${radius * 2} ${viewportHeight}`);

      const pathDefinition = `
        M${mid - trail},${padTop}
        ${innerRadius === 0 ? "" : `L${mid},${padTop}`}
        ${
          innerRadius === 0
            ? `L${padLeft},${padTop}`
            : `a${innerRadius},${innerRadius} 0 0 1 ${innerRadius} ${innerRadius}`
        }
        L${padLeft},${bottomArcY}
        ${
          innerRadius === 0
            ? `L${padLeft},${bottomY}`
            : `a${innerRadius},${innerRadius} 0 0 1 ${-innerRadius} ${innerRadius}`
        }
        L${mid - trail},${bottomY}
      `;

      track.setAttribute("d", pathDefinition);
      thumb.setAttribute("d", pathDefinition);

      const pathLength = Math.ceil(track.getTotalLength());
      trackLengthRef.current = pathLength;
      maxOffsetRef.current = Math.max(pathLength - thumbSize, 0);
      thumb.setAttribute("stroke-dasharray", `${thumbSize} ${pathLength}`);
    };

    const syncProgress = () => {
      const thumb = thumbRef.current;
      if (!isEnabled || !thumb) {
        return;
      }

      const scrollTop = window.scrollY || html.scrollTop || 0;
      const scrollMax = Math.max(html.scrollHeight - window.innerHeight, 0);
      const progress = scrollMax > 0 ? scrollTop / scrollMax : 0;
      const strokeOffset = -(maxOffsetRef.current * progress);

      thumb.setAttribute("stroke-dashoffset", `${strokeOffset}`);
      rafRef.current = null;
    };

    const scheduleProgress = () => {
      if (rafRef.current !== null) {
        return;
      }
      rafRef.current = window.requestAnimationFrame(syncProgress);
    };

    const onResize = () => {
      if (!isEnabled) {
        return;
      }
      syncPath();
      scheduleProgress();
    };

    const handleModeChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        enableCurvedScroll();
        syncPath();
        syncProgress();
        return;
      }

      disableCurvedScroll();
    };

    if (desktopQuery.matches) {
      enableCurvedScroll();
      syncPath();
      syncProgress();
    }

    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", onResize);
    desktopQuery.addEventListener("change", handleModeChange);

    return () => {
      disableCurvedScroll();
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", onResize);
      desktopQuery.removeEventListener("change", handleModeChange);

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div className="curved-scrollbar" aria-hidden="true">
      <svg
        ref={svgRef}
        className="curved-scrollbar__bar"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          ref={trackRef}
          className="curved-scrollbar__track"
          fill="none"
          strokeLinecap="round"
        />
        <path
          ref={thumbRef}
          className="curved-scrollbar__thumb"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default CurvedScroll;
