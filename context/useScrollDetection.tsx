import { useEffect, useRef } from "react";
import { usePromptContext } from "../context/Context";

export const useScrollDetection = (targetRef: React.RefObject<HTMLElement>) => {
  const { setShowCategoryMenu } = usePromptContext();
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!targetRef.current) return;

    // Create intersection observer
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // When ImageGallery comes into view (even partially)
          if (entry.isIntersecting) {
            setShowCategoryMenu(true);
          } else {
            // Check if we're scrolling up past the element
            const rect = entry.boundingClientRect;
            if (rect.top > 0) {
              // Element is below viewport, hide menu
              setShowCategoryMenu(false);
            }
          }
        });
      },
      {
        threshold: 0, // Trigger as soon as any part is visible
        rootMargin: "-100px 0px 0px 0px", // Offset to trigger slightly before element is visible
      }
    );

    // Start observing
    observerRef.current.observe(targetRef.current);

    // Cleanup
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [targetRef, setShowCategoryMenu]);
};
