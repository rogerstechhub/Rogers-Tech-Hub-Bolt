import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { Service } from '@/data/services';
import { formatMoney } from '@/lib/utils';

export default function ServiceCard({ service, currency = 'USD' }: { service: Service; currency?: 'USD' | 'UGX' }) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[service.icon] || Icons.Code2;
  return (
    <Link to={`/services/${service.slug}`} className="card card-hover p-6 group">
      <div className="h-12 w-12 rounded-xl bg-accent-600/10 text-accent-600 grid place-items-center mb-4 group-hover:scale-105 transition">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="h3 mb-2">{service.title}</h3>
      <p className="text-sm text-fg-soft mb-4">{service.short}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-fg">From {formatMoney(currency === 'USD' ? service.fromPriceUSD : service.fromPriceUGX, currency)}</span>
        <span className="text-sm text-accent-600 group-hover:underline">Learn more →</span>
      </div>
    </Link>
  );
}
