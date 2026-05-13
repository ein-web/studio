interface StatCardProps {
  label: string;
  value: string;
  colorClass?: string;
}

export default function StatCard({ label, value, colorClass = '' }: StatCardProps) {
  return (
    <div className="p-6 bg-surface-container-low rounded-lg transition-transform hover:scale-[1.02] cursor-default">
      <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-2">{label}</p>
      <p className={`font-headline text-3xl font-medium ${colorClass}`}>{value}</p>
    </div>
  );
}
