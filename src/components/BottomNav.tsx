import { LayoutDashboard, BarChart3, Zap, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export default function BottomNav() {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'usage', label: 'Usage', icon: BarChart3 },
    { id: 'automations', label: 'Automations', icon: Zap, active: true },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-nav border-t border-outline-variant/10 px-8 py-3 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-all duration-300 ${
            tab.active ? 'text-primary' : 'text-on-surface-variant opacity-60 hover:opacity-100'
          }`}
        >
          <tab.icon className={`w-6 h-6 ${tab.active ? 'fill-primary/20' : ''}`} />
          <span className="font-label text-[10px] font-medium uppercase tracking-wider">
            {tab.label}
          </span>
          {tab.active && (
            <motion.div
              layoutId="activeTab"
              className="w-1 h-1 rounded-full bg-primary mt-0.5"
            />
          )}
        </div>
      ))}
    </nav>
  );
}
