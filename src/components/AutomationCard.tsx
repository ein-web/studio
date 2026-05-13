import { LucideIcon } from 'lucide-react';
import { useState, ReactNode } from 'react';
import { motion } from 'motion/react';

interface AutomationCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  iconColorClass: string;
  bgColorClass: string;
  footerContent?: ReactNode;
  metrics?: { icon: LucideIcon; label?: string; value?: string }[];
  accentColorClass?: string;
  colSpan?: string;
}

export default function AutomationCard({
  title,
  description,
  icon: Icon,
  iconColorClass,
  bgColorClass,
  footerContent,
  metrics,
  colSpan = 'md:col-span-4',
}: AutomationCardProps) {
  const [enabled, setEnabled] = useState(true);

  return (
    <div
      className={`${colSpan} ${bgColorClass} rounded-xl p-8 editorial-shadow flex flex-col justify-between min-h-[320px] relative overflow-hidden group transition-all duration-500`}
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-primary-container/15 transition-all duration-700"></div>

      <div className="relative z-10 flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <div className={`w-12 h-12 rounded-lg ${iconColorClass.replace('text-', 'bg-').replace('/100', '')}/10 flex items-center justify-center mb-4`}>
            <Icon className={`w-6 h-6 ${iconColorClass}`} />
          </div>
          <h3 className="font-headline text-2xl md:text-3xl font-bold tracking-tight">{title}</h3>
          <p className="text-on-surface-variant text-base md:text-lg mt-2 max-w-md">{description}</p>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={enabled}
            onChange={() => setEnabled(!enabled)}
          />
          <div className="w-14 h-8 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
        </label>
      </div>

      <div className="relative z-10 mt-8">
        {metrics && (
          <div className="flex items-center gap-6">
            <div className="flex -space-x-2">
              {metrics.map((m, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-surface-container-highest border-2 border-surface-container-lowest flex items-center justify-center"
                >
                  <m.icon className="w-4 h-4 text-on-surface-variant" />
                </div>
              ))}
            </div>
            {metrics[0].label && (
              <span className="text-sm font-label text-on-surface-variant">{metrics[0].label}</span>
            )}
            {metrics[0].value && (
              <div className="ml-auto flex items-center gap-2 text-primary font-bold font-headline text-xl">
                <span>{metrics[0].value}</span>
              </div>
            )}
          </div>
        )}
        {footerContent}
      </div>
    </div>
  );
}
