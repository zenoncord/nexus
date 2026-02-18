import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  loading?: boolean;
  delay?: number;
}

export function StatsCard({ title, value, icon: Icon, trend, loading, delay = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className="glass-card p-6 rounded-2xl relative overflow-hidden group"
    >
      {/* Background Gradient Effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl -mr-10 -mt-10 transition-all duration-500 group-hover:bg-red-500/10" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/10 group-hover:border-red-500/30 transition-colors">
            <Icon className="w-6 h-6 text-red-500" />
          </div>
          {trend && (
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-500/10 text-green-500 border border-green-500/20">
              {trend}
            </span>
          )}
        </div>
        
        <h3 className="text-zinc-500 font-medium text-sm tracking-wide uppercase">{title}</h3>
        
        {loading ? (
          <div className="h-8 w-24 bg-zinc-800/50 rounded animate-pulse mt-1" />
        ) : (
          <div className="text-3xl font-bold font-display text-white mt-1 tabular-nums">
            {value}
          </div>
        )}
      </div>
    </motion.div>
  );
}
