import { Script } from "@/hooks/use-scripts";
import { motion } from "framer-motion";
import { Eye, Copy, Check, Lock, ShieldCheck, Globe } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface ScriptCardProps {
  script: Script;
  onView?: () => void;
  index: number;
}

export function ScriptCard({ script, onView, index }: ScriptCardProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    // In a real app, this would fetch the actual script content.
    // Since we don't have the script body in the preview, we'll simulate.
    navigator.clipboard.writeText(`loadstring(game:HttpGet("https://scriptblox.com/raw/${script.slug}"))()`);
    setCopied(true);
    
    toast({
      title: "Script Copied",
      description: "Loader copied to clipboard successfully.",
      className: "bg-zinc-900 border-red-500/20 text-white",
    });

    setTimeout(() => setCopied(false), 2000);
    onView?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative bg-card/40 border border-white/5 rounded-xl overflow-hidden hover:border-red-500/30 hover:bg-card/60 transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-black/50">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
        {script.game.imageUrl ? (
          <img 
            src={script.game.imageUrl} 
            alt={script.game.name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-700">
            <span className="text-xs font-mono">NO PREVIEW</span>
          </div>
        )}
        
        {/* Badges Overlay */}
        <div className="absolute top-2 left-2 z-20 flex flex-wrap gap-1">
          {script.verified && (
            <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30 backdrop-blur-sm">
              <ShieldCheck className="w-3 h-3 mr-1" /> Verified
            </Badge>
          )}
          {script.key && (
            <Badge variant="destructive" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 backdrop-blur-sm">
              <Lock className="w-3 h-3 mr-1" /> Key System
            </Badge>
          )}
           {script.isUniversal && (
            <Badge variant="outline" className="bg-purple-500/20 text-purple-400 border-purple-500/30 backdrop-blur-sm">
              <Globe className="w-3 h-3 mr-1" /> Universal
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-display font-bold text-lg leading-tight line-clamp-2 text-white group-hover:text-red-500 transition-colors">
            {script.title}
          </h3>
        </div>
        
        <p className="text-xs text-zinc-500 mb-4 line-clamp-1">
          {script.game.name}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex items-center text-zinc-400 text-xs">
            <Eye className="w-3 h-3 mr-1.5" />
            {script.views.toLocaleString()}
          </div>

          <Button 
            size="sm" 
            variant={copied ? "default" : "secondary"}
            className={`
              h-8 px-3 text-xs font-medium transition-all
              ${copied 
                ? "bg-green-600 hover:bg-green-700 text-white" 
                : "bg-white/5 hover:bg-red-600 hover:text-white text-zinc-300"}
            `}
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 mr-1.5" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 mr-1.5" /> Copy
              </>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
