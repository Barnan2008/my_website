import React, { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

export function PointerEffect() {
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Tight spring for the precision center dot
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 42, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 42, mass: 0.2 });

  // Smooth trailing spring for the outer interactive ring
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  // Soft atmospheric spring for the ambient background aura
  const glowX = useSpring(mouseX, { stiffness: 140, damping: 26, mass: 0.8 });
  const glowY = useSpring(mouseY, { stiffness: 140, damping: 26, mass: 0.8 });

  const ambientSpotlight = useMotionTemplate`radial-gradient(520px circle at ${glowX}px ${glowY}px, rgba(59, 130, 246, 0.085), rgba(124, 58, 237, 0.045) 42%, transparent 72%)`;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const updatePointerCapability = () => setHasFinePointer(mediaQuery.matches);
    updatePointerCapability();

    mediaQuery.addEventListener('change', updatePointerCapability);
    return () => mediaQuery.removeEventListener('change', updatePointerCapability);
  }, []);

  useEffect(() => {
    if (!hasFinePointer || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactiveEl = target.closest(
        'a, button, input, textarea, select, summary, [role="button"]'
      );
      setIsInteractive(Boolean(interactiveEl));
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeaveWindow = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        setIsVisible(false);
      }
    };
    const handleMouseEnterWindow = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseout', handleMouseLeaveWindow, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnterWindow, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseout', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, [hasFinePointer, prefersReducedMotion, isVisible, mouseX, mouseY]);

  if (!hasFinePointer || prefersReducedMotion) {
    return null;
  }

  const ringScale = isPressed ? 0.8 : isInteractive ? 1.48 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {/* Ambient Illumination Following Pointer */}
      <motion.div
        style={{ background: ambientSpotlight }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none fixed inset-0"
      />

      {/* Spring-Trailing Outer Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: ringScale,
        }}
        transition={{
          opacity: { duration: 0.18 },
          scale: { type: 'spring', stiffness: 380, damping: 24 },
        }}
        className={`pointer-events-none fixed top-0 left-0 w-8 h-8 rounded-full border transition-colors duration-150 will-change-transform ${
          isInteractive
            ? 'border-violet-400/75 bg-blue-500/10 shadow-[0_0_20px_rgba(124,58,237,0.3)]'
            : 'border-blue-400/45 bg-transparent shadow-[0_0_14px_rgba(59,130,246,0.2)]'
        }`}
      />

      {/* Precision Core Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? (isInteractive ? 0.35 : 0.95) : 0,
          scale: isPressed ? 1.5 : isInteractive ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 shadow-[0_0_10px_rgba(96,165,250,0.9)] will-change-transform"
      />
    </div>
  );
}
