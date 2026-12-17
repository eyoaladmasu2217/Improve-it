import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { LogoMark } from '../ui/Logo';

export function Footer() {
  return (
    <footer className="bg-[#F2EFEB] border-t border-[#E4E1DB]">
      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 text-[#1C1917]">
              <LogoMark size={30} color="#1C1917" />
              <span className="font-sans text-[20px] font-semibold tracking-[-0.02em]">
                Improve<span className="text-[#1C1917]/45">-it</span>
              </span>
            </Link>
            <p className="mt-6 max-w-[320px] text-[15px] leading-7 text-[#5C5856]">
              The honest self-improvement platform. Audit what’s holding you back. Build a plan that actually fits you.
            </p>
            <div className="mt-8 flex items-center gap-3 text-[13px] text-[#7A7673]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#6F8A7A]" />
              <span>Built for real progress, not perfection.</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#1C1917] mb-4">Platform</p>
              <ul className="space-y-3">
                <li><a href="/#how-it-works" className="text-[14px] text-[#5C5856] hover:text-[#1C1917] transition-colors">How it works</a></li>
                <li><a href="/#what-you-get" className="text-[14px] text-[#5C5856] hover:text-[#1C1917] transition-colors">What you get</a></li>
                <li><Link to="/audit" className="text-[14px] text-[#5C5856] hover:text-[#1C1917] transition-colors">Start the audit</Link></li>
                <li><Link to="/dashboard" className="text-[14px] text-[#5C5856] hover:text-[#1C1917] transition-colors">Your plan</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#1C1917] mb-4">Focus areas</p>
              <ul className="space-y-3">
                <li><span className="text-[14px] text-[#5C5856]">Dating profile</span></li>
                <li><span className="text-[14px] text-[#5C5856]">Fitness & body</span></li>
                <li><span className="text-[14px] text-[#5C5856]">Style & grooming</span></li>
                <li><span className="text-[14px] text-[#5C5856]">Hobbies & growth</span></li>
              </ul>
            </div>
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#1C1917] mb-4">Principles</p>
              <ul className="space-y-3">
                <li><span className="text-[14px] text-[#5C5856]">Honest, not harsh</span></li>
                <li><span className="text-[14px] text-[#5C5856]">Private by default</span></li>
                <li><span className="text-[14px] text-[#5C5856]">Actionable steps</span></li>
                <li><span className="text-[14px] text-[#5C5856]">Built for consistency</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#DAD7D1] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[#7A7673]">© {new Date().getFullYear()} Improve-it. All rights reserved.</p>
          <div className="flex items-center gap-6 text-[13px] text-[#7A7673]">
            <span>Your data stays in your browser.</span>
            <span className="hidden sm:inline text-[#CFCBC5]">|</span>
            <span className="hidden sm:inline">Made with care.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}