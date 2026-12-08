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
        { threshold: viewport?.amount || 0.1 }
      );
      observer.observe(ref.current);
      return () => observer.disconnect();
    }, [whileInView, viewport?.amount, viewport?.once]);

    const delayMs = transition?.delay ? Math.round(transition.delay * 1000) : 0;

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
        ? { opacity: 0, transform: 'translateY(22px) scale(0.97)', ...style }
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

/**
 * Interactive 3D micro-tilt + spotlight glow card for modern landing sections.
 */
export function TiltMotionCard({ children, className = '', delay = 0 }) {
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, hovered: false });

  useEffect(() => {
    if (!cardRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 6,
      rotateY: (x - 0.5) * 6,
      glowX: Math.round(x * 100),
      glowY: Math.round(y * 100),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, hovered: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${
              tilt.hovered ? '-6px' : '0px'
            })`
          : 'perspective(900px) translateY(24px) scale(0.97)',
        transition: tilt.hovered
          ? 'transform 120ms ease-out, box-shadow 250ms ease-out'
          : `opacity 550ms ease-out ${delay}ms, transform 550ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, box-shadow 250ms ease-out`,
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Subtle Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(225, 29, 116, 0.08), rgba(0, 151, 167, 0.05) 40%, transparent 70%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </div>
  );
}

/**
 * Smooth animated counter when scrolled into view (supports formats like "14,500+", "97.4%", "20+ Cities").
 */
export function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = String(value).match(/^([\d,.]+)(.*)$/);
    if (!match || !ref.current) return;

    const rawNum = match[1].replace(/,/g, '');
    const target = parseFloat(rawNum);
    const decimals = rawNum.includes('.') ? rawNum.split('.')[1].length : 0;
    const suffix = match[2] || '';
    const hasComma = match[1].includes(',');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const duration = 1100;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          const formatted = decimals
            ? current.toFixed(decimals)
            : hasComma
              ? Math.round(current).toLocaleString('en-US')
              : String(Math.round(current));
          setDisplay(`${formatted}${suffix}`);
          if (progress < 1) requestAnimationFrame(tick);
          else setDisplay(value);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{display}</span>;
}

/**
 * Top scroll progress indicator bar.
 */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-[#0097A7] via-[#E11D74] to-[#F472B6] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
