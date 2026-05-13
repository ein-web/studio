import { ListFilter, Plus, Leaf, Droplets, CloudRain, Zap, Lightbulb, Thermometer, ShieldCheck } from 'lucide-react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import StatCard from './components/StatCard';
import AutomationCard from './components/AutomationCard';
import EVCard from './components/EVCard';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="bg-surface min-h-screen text-on-surface selection:bg-primary/20">
      <Header />

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Editorial Header Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-block px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label text-xs font-bold mb-4 shadow-sm">
                OPTIMIZED
              </span>
              <h2 className="font-headline text-5xl md:text-7xl font-medium tracking-tighter leading-none mb-6">
                Automations
              </h2>
              <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed font-light">
                The Luminous Engine is currently managing <span className="font-bold text-primary italic">7 active flows</span> to reduce your carbon footprint while maximizing grid efficiency.
              </p>
            </div>
            <div className="flex gap-2">
              <button className="px-6 py-3 bg-surface-container-highest rounded-lg font-medium flex items-center gap-2 transition-all hover:bg-surface-container-high active:scale-95">
                <ListFilter className="w-4 h-4" />
                <span>Filter</span>
              </button>
              <button className="px-6 py-3 bg-primary text-on-primary rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-primary-container/20 active:scale-95">
                <Plus className="w-4 h-4" />
                <span>New Flow</span>
              </button>
            </div>
          </div>
        </motion.section>

        {/* Asymmetric Bento Grid for Automations */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Featured Card: Peak Hours Eco Mode */}
          <AutomationCard
            colSpan="md:col-span-8"
            title="Peak Hours Eco Mode"
            description="Automatically dims lights and adjusts HVAC when energy demand is highest."
            icon={Leaf}
            iconColorClass="text-primary"
            bgColorClass="bg-surface-container-lowest"
            metrics={[
              { icon: Lightbulb, label: 'Influences 12 devices', value: '-15% kWh' },
              { icon: Thermometer },
            ]}
          />

          {/* Side Card: Smart Sprinkler */}
          <AutomationCard
            colSpan="md:col-span-4"
            title="Smart Sprinkler"
            description="Based on local rain forecast. Skips cycles when precipitation is predicted."
            icon={Droplets}
            iconColorClass="text-secondary"
            bgColorClass="bg-surface-container"
            footerContent={
              <div className="pt-6 mt-6 border-t border-outline-variant/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CloudRain className="w-4 h-4 text-secondary" />
                  <span className="text-xs font-medium">80% Rain Chance</span>
                </div>
                <span className="text-xs font-bold text-secondary uppercase tracking-widest">Idle</span>
              </div>
            }
          />

          {/* Full Width Content / Stats */}
          <div className="md:col-span-12 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard label="Daily Savings" value="$4.20" />
              <StatCard label="Carbon Offset" value="12.4kg" />
              <StatCard label="Efficiency Score" value="94/100" colorClass="text-primary" />
              <StatCard label="Grid Health" value="Stable" />
            </div>
          </div>

          {/* EV Card: Bottom Wide */}
          <EVCard />
        </div>

        {/* Footer Visual Section */}
        <section className="mt-20 flex flex-col items-center">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent mb-8"></div>
          <p className="font-label text-sm text-on-surface-variant flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            System algorithms are optimized for Northern European Grid Standards
          </p>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

