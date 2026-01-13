import { useState, useEffect } from 'react';

// Breakpoint definitions
const BREAKPOINTS = {
  md: 768,   // medium screens
  lg: 1024,  // large screens
  xl: 1280,  // extra large screens
  xxl: 1536, // 2x extra large screens
};

// Icon sizes for each breakpoint
const ICON_SIZES = {
  base: 24,   // default (mobile)
  md: 24,     // medium screens
  lg: 28,     // large screens
  xl: 32,     // extra large screens
  xxl: 56,    // 2x extra large screens (xxxxl)
};

export const useResponsiveIconSize = () => {
  const [iconSize, setIconSize] = useState(ICON_SIZES.base);
  const [currentBreakpoint, setCurrentBreakpoint] = useState('base');

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;

      if (width >= BREAKPOINTS.xxl) {
        setIconSize(ICON_SIZES.xxl);
        setCurrentBreakpoint('xxl');
      } else if (width >= BREAKPOINTS.xl) {
        setIconSize(ICON_SIZES.xl);
        setCurrentBreakpoint('xl');
      } else if (width >= BREAKPOINTS.lg) {
        setIconSize(ICON_SIZES.lg);
        setCurrentBreakpoint('lg');
      } else if (width >= BREAKPOINTS.md) {
        setIconSize(ICON_SIZES.md);
        setCurrentBreakpoint('md');
      } else {
        setIconSize(ICON_SIZES.base);
        setCurrentBreakpoint('base');
      }
    };

    // Set initial size
    updateSize();

    // Listen for resize events
    window.addEventListener('resize', updateSize);

    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return { iconSize, currentBreakpoint, BREAKPOINTS, ICON_SIZES };
};

export default useResponsiveIconSize;
