import { CheckCircle2, X } from 'lucide-react';

interface ToastBannerProps {
  message: string | null;
  onDismiss: () => void;
  tone?: 'dark' | 'light';
}

export function ToastBanner({ message, onDismiss, tone = 'dark' }: ToastBannerProps) {
  if (!message) return null;

  const isLight = tone === 'light';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[75] max-w-[92vw] panel-fade-up"
    >
      <div
        className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full shadow-2xl backdrop-blur-xl border text-sm ${
          isLight
            ? 'bg-[#231A14]/95 text-[#FFF8F5] border-[#DBC1BB]/40'
            : 'bg-[#090D1F]/95 text-[#DEE1FB] border-[#6CD3F7]/45'
        }`}
      >
        <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap truncate max-w-[70vw] sm:max-w-md">{message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-0.5 rounded-full opacity-75 hover:opacity-100 transition-opacity shrink-0"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
