"use client";

import { ReactLenis } from '@studio-freight/react-lenis';

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis 
      root 
      options={{ 
        lerp: 0.1, // TIGHTENED: Increased from 0.05 to 0.1 for a snappier, faster response
        duration: 1.2, // TIGHTENED: Reduced momentum drag so it doesn't feel sluggish
        smoothWheel: true, 
      }}
    >
      {/* @ts-ignore - Bypassing the React 19 strict type clash */}
      {children}
    </ReactLenis>
  );
}