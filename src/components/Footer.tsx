import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-[#DDE8DF] bg-white py-8 text-xs text-[#52645A]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2E7D4F] text-white">
            <Leaf className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-sm font-extrabold text-[#18261E]">
              {siteConfig.brandName}
            </p>
            <p className="text-[11px] text-[#52645A]">{siteConfig.slogan}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-medium">
          <Link to="/" className="hover:text-[#2E7D4F]">
            Khảo sát 60s
          </Link>
          <Link to="/ket-qua#bang-gia" className="hover:text-[#2E7D4F]">
            Bảng giá
          </Link>
          <Link to="/kcal" className="hover:text-[#2E7D4F]">
            Tra cứu Kcal
          </Link>
          <Link to="/thuc-don" className="hover:text-[#2E7D4F]">
            Thực đơn của tôi
          </Link>
        </div>
      </div>
    </footer>
  );
}
