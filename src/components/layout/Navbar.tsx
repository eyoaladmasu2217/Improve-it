import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Container } from '../ui/Container';
import { LogoWordmark } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { useAudit } from '../../context/AuditContext';

const navLinkBase =
  'text-[14px] text-[#5C5856] hover:text-[#1C1917] transition-colors duration-200';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { result } = useAudit();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 960) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  const planLabel = result ? 'Your plan' : 'Your plan';
  const ctaLabel = result ? 'View your plan' : 'Start your audit';
  const ctaTo = result ? '/dashboard' : '/audit';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-[#F7F6F3]/92 backdrop-blur-md border-b border-[#E4E1DB]/90' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="relative z-10 flex-shrink-0" aria-label="Improve-it home">
            <LogoWordmark />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            <a href="/#how-it-works" className={navLinkBase}>How it works</a>
            <a href="/#what-you-get" className={navLinkBase}>What you get</a>
            <NavLink to="/audit" className={({ isActive }) => `${navLinkBase} ${isActive ? 'text-[#1C1917]' : ''}`}>
              The audit
            </NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => `${navLinkBase} ${isActive ? 'text-[#1C1917]' : ''}`}>
              {planLabel}
            </NavLink>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <Link to={result ? '/audit' : '/#how-it-works'} className="text-[14px] text-[#5C5856] hover:text-[#1C1917] transition-colors">
              {result ? 'Retake audit' : 'See how it works'}
            </Link>
            <ButtonLink to={ctaTo} size="md" variant="primary">
              {ctaLabel}
            </ButtonLink>
          </div>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] text-[#1C1917] hover:bg-[#EAE7E1]/70 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden border-t border-[#E4E1DB] bg-[#F7F6F3] transition-all duration-300 ${
          open ? 'max-h-[420px]' : 'max-h-0 border-transparent'
        }`}
      >
        <Container className="py-5">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <a href="/#how-it-works" className="py-3 text-[15px] text-[#3D3A38]">How it works</a>
            <a href="/#what-you-get" className="py-3 text-[15px] text-[#3D3A38]">What you get</a>
            <NavLink to="/audit" className="py-3 text-[15px] text-[#3D3A38]">The audit</NavLink>
            <NavLink to="/dashboard" className="py-3 text-[15px] text-[#3D3A38]">{planLabel}</NavLink>
            <div className="pt-4 mt-2 border-t border-[#E4E1DB] flex flex-col gap-3">
              <ButtonLink to={ctaTo} size="lg" variant="primary" className="w-full">
                {ctaLabel}
              </ButtonLink>
              {result && (
                <ButtonLink to="/audit" size="lg" variant="outline" className="w-full">
                  Retake the audit
                </ButtonLink>
              )}
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}