import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

export default function SiteShareButton() {
  const [copied, setCopied] = useState(false);

  async function shareSite() {
    const shareData = {
      title: 'Rogers Tech Hub',
      text: 'Discover Rogers Tech Hub — turning ideas into powerful digital experiences.',
      url: window.location.origin,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      try {
        await navigator.clipboard.writeText(shareData.url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } catch {
        setCopied(false);
      }
    }
  }

  return (
    <div className="fixed bottom-5 left-5 z-40">
      <button
        type="button"
        onClick={shareSite}
        aria-label={copied ? 'Website link copied' : 'Share Rogers Tech Hub'}
        className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-bg px-4 text-sm font-semibold text-fg shadow-card transition hover:-translate-y-0.5 hover:border-accent-500 focus-visible:ring-2 focus-visible:ring-accent-500"
      >
        {copied ? <Check className="h-4 w-4 text-success-600" /> : <Share2 className="h-4 w-4 text-accent-600" />}
        {copied ? 'Link copied' : 'Share website'}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? 'Website link copied to clipboard.' : ''}</span>
    </div>
  );
}
