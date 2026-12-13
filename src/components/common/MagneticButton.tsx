import React, { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'dark' | 'outline' | 'yellow';
  className?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  cursorLabel?: string;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  target,
  rel,
  download,
  type = 'button',
  disabled = false,
  cursorLabel,
  ariaLabel,
}) => {
  const btnRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || disabled) return;
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate3d(${(dx * 0.22).toFixed(2)}px, ${(dy * 0.28).toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const variantClasses: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
    primary:
      'bg-[#C8102E] text-white hover:bg-[#950B20] border border-[#C8102E] hover:border-[#950B20]',
    dark:
      'bg-[#111111] text-white hover:bg-[#C8102E] border border-[#111111] hover:border-[#C8102E]',
    outline:
      'bg-transparent text-[#171717] border border-[#171717]/30 hover:border-[#C8102E] hover:bg-[#171717] hover:text-white',
    yellow:
      'bg-[#FFD43B] text-[#111111] hover:bg-white border border-[#FFD43B]',
  };

  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-mono-telemetry text-xs font-semibold uppercase tracking-[0.14em] transition-[background-color,color,border-color,transform] duration-200 ease-out will-change-transform select-none ${variantClasses[variant]} ${
    disabled ? 'opacity-50 pointer-events-none' : ''
  } ${className}`;

  const cornerMarks = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-1.5 w-1.5 border-l border-t border-current opacity-50 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-1.5 w-1.5 border-b border-r border-current opacity-50 transition-opacity group-hover:opacity-100"
      />
    </>
  );

  if (href) {
    return (
      <a
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        download={download}
        aria-label={ariaLabel}
        data-cursor="cta"
        data-cursor-label={cursorLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={baseClasses}
      >
        {cornerMarks}
        {children}
      </a>
    );
  }

  return (
    <button
      ref={btnRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      data-cursor="cta"
      data-cursor-label={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={baseClasses}
    >
      {cornerMarks}
      {children}
    </button>
  );
};
