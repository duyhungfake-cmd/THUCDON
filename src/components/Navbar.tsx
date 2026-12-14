import { NavLink } from 'react-router-dom';
import { Leaf, Calculator, ClipboardList, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'inline-flex items-center gap-1 rounded-full px-1.5 py-1.5 text-[11px] sm:px-3 sm:py-2 sm:text-sm font-semibold transition-colors whitespace-nowrap',
      isActive
        ? 'bg-[#2E7D4F] text-white shadow-xs'
        : 'text-[#314438] hover:bg-[#E3F1E8] hover:text-[#18261E]',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDE8DF] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-1 px-2 py-2 sm:gap-2 sm:px-6 sm:py-2.5">
        <NavLink
          to="/"
          className="flex shrink-0 items-center gap-1 sm:gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D4F] rounded-lg"
        >
          <span className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-[#2E7D4F] text-white shadow-xs">
            <Leaf className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-xs font-extrabold tracking-tight text-[#18261E] sm:text-base">
              {siteConfig.brandShort}
            </span>
            <span className="hidden text-[11px] font-medium text-[#52645A] sm:block">
              EatClean món Việt
            </span>
          </div>
        </NavLink>

        <nav aria-label="Điều hướng chính" className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
          <NavLink to="/" end className={linkClass}>
            <Sparkles className="hidden h-3.5 w-3.5 shrink-0 sm:inline" />
            <span>Khảo sát</span>
          </NavLink>
          <NavLink to="/kcal" className={linkClass}>
            <Calculator className="hidden h-3.5 w-3.5 shrink-0 sm:inline" />
            <span>Tra cứu Kcal</span>
          </NavLink>
          <NavLink to="/thuc-don" className={linkClass}>
            <ClipboardList className="hidden h-3.5 w-3.5 shrink-0 sm:inline" />
            <span>Thực đơn của tôi</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
