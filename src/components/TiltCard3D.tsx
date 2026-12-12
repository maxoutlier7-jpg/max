import React, {useRef, useState} from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  highlightViolet?: boolean;
}

/**
 * Container com efeito 3D sutil por perspectiva e reflexo metálico/roxo neon
 * usando apenas transform/opacity para respeitar o orçamento de GPU e prefers-reduced-motion.
 */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 6,
  highlightViolet = false,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  );
  const [sheenPos, setSheenPos] = useState({x: 50, y: 50, opacity: 0});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - relY) * (maxTilt * 2);

    setTransformStyle(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`,
    );
    setSheenPos({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100),
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle(
      'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    );
    setSheenPos((prev) => ({...prev, opacity: 0}));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{transform: transformStyle}}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {/* Reflexo especular 3D seguindo o ponteiro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: sheenPos.opacity,
          background: highlightViolet
            ? `radial-gradient(520px circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(168, 85, 247, 0.16), rgba(212, 212, 216, 0.06) 38%, transparent 70%)`
            : `radial-gradient(480px circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(228, 228, 231, 0.10), rgba(139, 92, 246, 0.06) 42%, transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}
