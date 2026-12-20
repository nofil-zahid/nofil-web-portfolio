'use client';
import Button from '@/components/core/Button';
import { routes } from '@/constants/routes';
import { useBooleanToggle } from '@/hooks/core/use-boolean-toggle';
import { handleAsync, openAsBlobInNewTab } from '@/utils/api';
import { ExternalLink, MessageCircle, Terminal } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Actions() {
  const router = useRouter();
  const { state: isCvLoading, enable: startCvLoading, disable: stopCvLoading } = useBooleanToggle();

  const handleContactMe = () => {
    router.push(routes.ui.contact);
  };

  const handleDownloadCV = handleAsync(
    () => {
      startCvLoading();
      return openAsBlobInNewTab('/cv3-nofil.pdf');
    },
    {
      onError: (err) => {
        console.error('Error opening CV:', err);
      },
      onFinally: stopCvLoading,
    },
  );

  return (
    <div className="mt-10 flex w-full flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center lg:w-auto">
      <Button onClick={handleDownloadCV} isLoading={isCvLoading} customClass="w-full sm:w-auto">
        <ExternalLink size={16} className="group-hover:animate-bounce" />
        <span className="relative z-10">View CV</span>
      </Button>
      <Button onClick={handleContactMe} customClass="w-full sm:w-auto">
        <MessageCircle size={16} className="transition-transform group-hover:scale-110" />
        <span className="relative z-10">Contact Me</span>
      </Button>

      <div className="hidden items-center gap-2 font-mono text-xs text-neutral-500 sm:ml-2 sm:inline-flex">
        <span className="h-4 w-px bg-neutral-800" aria-hidden="true" />
        <Terminal size={13} className="text-emerald-400/80" />
        <kbd className="rounded border border-emerald-500/25 bg-emerald-950/30 px-1.5 py-0.5 text-[11px] text-emerald-300/90">
          Ctrl / Cmd + K
        </kbd>
        <span>for terminal</span>
      </div>
    </div>
  );
}
