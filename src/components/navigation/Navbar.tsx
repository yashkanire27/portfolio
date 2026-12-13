import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { PROFILE } from '../../data/profile';

const NAV_ITEMS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'expertise', label: 'TECH STACK' },
  { id: 'contact', label: 'CONTACT' },
];

export const Navbar: React.FC = () => {
  const { scrollY, progress, activeSection } = useScrollProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isScrolled = scrollY > 48;

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-white/10 bg-[#111111]/92 text-white backdrop-blur-md shadow-lg'
            : 'border-b border-[#171717]/10 bg-[#F4F1EB]/75 text-[#171717] backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: YK monogram + YASH KANIRE */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            data-cursor="nav"
            className="group flex items-center gap-3 focus-visible:outline-2"
          >
            <span className="flex h-9 w-9 items-center justify-center bg-[#C8102E] font-display text-lg tracking-wider text-white transition-transform duration-200 group-hover:scale-105">
              {PROFILE.monogram}
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-headline text-lg tracking-[0.08em]">
                {PROFILE.name.toUpperCase()}
              </span>
              <span
                className={`font-mono-telemetry text-[9px] uppercase tracking-[0.2em] ${
                  isScrolled ? 'text-[#A8A29E]' : 'text-[#77716B]'
                }`}
              >
                NO. {PROFILE.racingNumber} // PORTFOLIO {PROFILE.year}
              </span>
            </div>
          </a>

          {/* Right: Desktop Links + CTA */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  data-cursor="nav"
                  className={`relative px-3.5 py-2 font-mono-telemetry text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? isScrolled
                        ? 'text-white'
                        : 'text-[#C8102E]'
                      : isScrolled
                      ? 'text-[#A8A29E] hover:text-white'
                      : 'text-[#171717]/75 hover:text-[#171717]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-sector"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#C8102E]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              data-cursor="cta"
              className="ml-4 inline-flex items-center gap-1.5 bg-[#C8102E] px-4 py-2 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#950B20]"
            >
              LET&apos;S CONNECT
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center border lg:hidden ${
              isScrolled
                ? 'border-white/20 text-white'
                : 'border-[#171717]/20 text-[#171717]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Scroll Telemetry Progress Bar */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full origin-left bg-[#C8102E] transition-transform duration-75"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {/* Mobile Pit-Lane Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-40 border-b border-white/15 bg-[#111111] px-5 py-6 text-white shadow-2xl lg:hidden"
          >
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono-telemetry text-[10px] uppercase tracking-[0.2em] text-[#FFD43B]">
                PIT WALL NAVIGATION
              </span>
              <span className="font-mono-telemetry text-[10px] text-[#77716B]">
                SECTOR // {activeSection.toUpperCase()}
              </span>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between border-b border-white/5 py-3.5 font-headline text-2xl tracking-wider transition-colors ${
                      active ? 'text-[#C8102E]' : 'text-white hover:text-[#FFD43B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-telemetry text-xs text-[#77716B]">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="mt-5 flex w-full items-center justify-center gap-2 bg-[#C8102E] py-3.5 font-mono-telemetry text-xs font-semibold uppercase tracking-[0.16em] text-white"
            >
              LET&apos;S CONNECT
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
