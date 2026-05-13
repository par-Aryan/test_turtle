// hooks/useLenisScroll.ts
import { useEffect, useRef, useCallback } from 'react';

interface LenisOptions {
  duration?: number;
  easing?: (t: number) => number;
  orientation?: 'vertical' | 'horizontal';
  gestureOrientation?: 'vertical' | 'horizontal' | 'both';
  smoothWheel?: boolean;
  wheelMultiplier?: number;
  touchMultiplier?: number;
  infinite?: boolean;
  autoRaf?: boolean;
  syncTouch?: boolean;
  touchInertiaMultiplier?: number;
}

export function useLenisScroll(options?: LenisOptions) {
  const lenisRef = useRef<any>(null);
  const rafRef = useRef<number>();
  const isInitialized = useRef(false);

  // Memoized RAF function to prevent recreation on every render
  const tick = useCallback((time: number) => {
    if (lenisRef.current) {
      lenisRef.current.raf(time);
      rafRef.current = requestAnimationFrame(tick);
    }
  }, []);

  // Memoized scroll handler
  const handleScroll = useCallback((e: any) => {
    // Custom scroll logic can be added here
    // Debounce heavy operations if needed
  }, []);

  useEffect(() => {
    let mounted = true;

    const initializeLenis = async () => {
      try {
        const { default: Lenis } = await import('lenis');
        
        if (!mounted) return;

        // Optimized default options for better performance
        const defaultOptions: LenisOptions = {
          duration: 1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 2,
          infinite: false,
          autoRaf: false, // We handle RAF manually for better control
          syncTouch: true, // Better touch responsiveness
          touchInertiaMultiplier: 35, // Improved touch inertia
        };

        const mergedOptions = { ...defaultOptions, ...options };

        // Initialize Lenis
        lenisRef.current = new Lenis(mergedOptions);
        
        // Add scroll listener
        lenisRef.current.on('scroll', handleScroll);

        // Start RAF loop
        rafRef.current = requestAnimationFrame(tick);
        isInitialized.current = true;

        // Force initial update to prevent lag on first interaction
        lenisRef.current.resize();
        
      } catch (error) {
        console.warn('Failed to initialize Lenis:', error);
      }
    };

    initializeLenis();

    // Handle visibility change to pause/resume when tab is not active
    const handleVisibilityChange = () => {
      if (lenisRef.current) {
        if (document.hidden) {
          lenisRef.current.stop();
          if (rafRef.current) {
            cancelAnimationFrame(rafRef.current);
          }
        } else {
          lenisRef.current.start();
          rafRef.current = requestAnimationFrame(tick);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Cleanup function
    return () => {
      mounted = false;
      
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      
      if (lenisRef.current) {
        lenisRef.current.off('scroll', handleScroll);
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      isInitialized.current = false;
    };
  }, []); // Remove options from dependency array to prevent recreation

  // Memoized control methods
  const scrollTo = useCallback((target: string | number, options?: any) => {
    if (lenisRef.current && isInitialized.current) {
      lenisRef.current.scrollTo(target, options);
    }
  }, []);

  const stop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.stop();
    }
  }, []);

  const start = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.start();
    }
  }, []);

  const resize = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.resize();
    }
  }, []);

  // Return methods and state
  return {
    lenis: lenisRef.current,
    isReady: isInitialized.current,
    scrollTo,
    stop,
    start,
    resize,
  };
}