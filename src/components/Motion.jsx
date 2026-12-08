import React, { useEffect, useRef, useState } from 'react';

function createMotionElement(Tag) {
  return function MotionElement({
    children,
    className = '',
    style = {},
    initial,
    animate,
    whileInView,
    whileHover,
    whileTap,
    exit,
    transition,
    viewport,
    layout,
    ...rest
  }) {
    const ref = useRef(null);
    const [inView, setInView] = useState(!whileInView);

    useEffect(() => {
      if (!whileInView || !ref.current) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (viewport?.once !== false) {
              observer.disconnect();
            }
          }
        },
        { threshold: viewport?.amount || 0.12 }
      );
      observer.observe(ref.current);
      return () => observer.disconnect();
    }, [whileInView, viewport?.amount, viewport?.once]);

    const delayMs = transition?.delay ? Math.round(transition.delay * 1000) : 0;

    // Support continuous float/pulse animations when animate uses keyframe arrays
    const isFloatingLoop =
      animate &&
      (Array.isArray(animate.y) || Array.isArray(animate.scale)) &&
      transition?.repeat === Infinity;

    const animClass = isFloatingLoop
      ? Array.isArray(animate.scale)
        ? 'motion-bubble-pulse'
        : 'motion-float'
      : '';

    const hoverClass = whileHover
      ? 'hover:-translate-y-1.5 hover:scale-[1.015] transition-all duration-300 ease-out'
      : 'transition-all duration-500 ease-out';

    const tapClass = whileTap ? 'active:scale-[0.98]' : '';

    const revealStyle =
      whileInView && !inView
        ? { opacity: 0, transform: 'translateY(20px) scale(0.98)', ...style }
        : {
            opacity: 1,
            transform: 'translateY(0px) scale(1)',
            transitionDelay: delayMs ? `${delayMs}ms` : undefined,
            ...style,
          };

    return (
      <Tag
        ref={ref}
        style={revealStyle}
        className={`${hoverClass} ${tapClass} ${animClass} ${className}`.trim()}
        {...rest}
      >
        {children}
      </Tag>
    );
  };
}

export const motion = {
  div: createMotionElement('div'),
  button: createMotionElement('button'),
  a: createMotionElement('a'),
};

export function AnimatePresence({ children }) {
  return <>{children}</>;
}
