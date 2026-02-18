import { StatsCard } from "@/components/StatsCard";
import { useStats } from "@/hooks/use-scripts";
import { Activity, Code2, Terminal, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: stats, isLoading } = useStats();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative py-12 px-6 rounded-3xl overflow-hidden bg-gradient-to-br from-red-950/30 to-background border border-red-900/20">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Terminal className="w-64 h-64 text-red-500" />
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Welcome to <span className="text-red-500">Nexus</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-400 leading-relaxed"
          >
            Access premium script execution analytics and discover high-quality resources for your development needs.
          </motion.p>
        </div>
      </section>

      {/* Stats Grid */}
      <section>
        <h2 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-red-500" />
          Live Analytics
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Commands"
            value={stats?.totalCommandsUsed.toLocaleString() || "0"}
            icon={Terminal}
            loading={isLoading}
            delay={1}
            trend="+12% this week"
          />
          <StatsCard
            title="Scripts Viewed"
            value={stats?.totalScriptsViewed.toLocaleString() || "0"}
            icon={Code2}
            loading={isLoading}
            delay={2}
            trend="+5% today"
          />
          <StatsCard
            title="Active Users"
            value="1,248" // Mock data for demo
            icon={Users}
            loading={isLoading}
            delay={3}
          />
          <StatsCard
            title="System Status"
            value="Online"
            icon={Activity}
            loading={isLoading}
            delay={4}
          />
        </div>
      </section>

      {/* Recent Activity / Updates Mockup */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-4">System Updates</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="w-2 h-2 mt-2 rounded-full bg-red-500 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Patch Note v2.{i}.0 Released</h4>
                  <p className="text-xs text-zinc-400 mt-1">Improved execution stability and added support for new game engines.</p>
                </div>
                <span className="text-xs text-zinc-600 whitespace-nowrap ml-auto">2h ago</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 bg-gradient-to-b from-red-900/10 to-transparent">
          <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full p-3 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors text-left flex items-center justify-between">
              Submit a Script
              <Terminal className="w-4 h-4 opacity-70" />
            </button>
            <button className="w-full p-3 rounded-lg bg-white/5 text-zinc-300 text-sm font-medium hover:bg-white/10 transition-colors text-left flex items-center justify-between">
              Join Discord
              <Users className="w-4 h-4 opacity-70" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
