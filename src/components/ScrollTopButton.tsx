import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ScrollTopButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={cn('fixed bottom-24 right-5 z-40 btn-primary h-11 w-11 p-0 rounded-full shadow-card transition-all', show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none')}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
