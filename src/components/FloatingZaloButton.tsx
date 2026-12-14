import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export function FloatingZaloButton() {
  const { openZaloModal } = useApp();
  const location = useLocation();

  // Trên trang /kcal luôn nâng nút Zalo lên trên thanh nhật ký dính đáy ở màn mobile/tablet (<lg)
  const isKcalPage = location.pathname === '/kcal';

  return (
    <button
      type="button"
      onClick={() => openZaloModal('30-ngay')}
      aria-label="Nhắn Zalo tư vấn thực đơn"
      className={[
        'fixed right-3.5 z-30 inline-flex items-center gap-2 rounded-full bg-[#2E7D4F] px-3.5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#18261E]/20 transition-all hover:bg-[#23633E] hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D4F] focus-visible:ring-offset-2 sm:right-5 sm:px-4 sm:py-3 sm:text-sm',
        isKcalPage ? 'bottom-[78px] lg:bottom-6' : 'bottom-4 sm:bottom-6',
      ].join(' ')}
    >
      <MessageCircle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
      <span className="hidden sm:inline">Tư vấn Zalo</span>
      <span className="sm:hidden">Zalo</span>
    </button>
  );
}
