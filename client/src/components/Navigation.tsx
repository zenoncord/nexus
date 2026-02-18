import { Link, useLocation } from "wouter";
import { LayoutDashboard, ScrollText, Terminal, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/scripts", label: "Script Library", icon: ScrollText },
    // { href: "/commands", label: "Commands", icon: Terminal }, // Future feature
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center shadow-lg shadow-red-900/20 group-hover:shadow-red-500/40 transition-all">
            <Terminal className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">
            NEXUS<span className="text-red-500">.EXEC</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <button
                className={`
                  relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  flex items-center gap-2
                  ${isActive(link.href) 
                    ? "text-white bg-white/5 shadow-inner" 
                    : "text-zinc-400 hover:text-white hover:bg-white/5"}
                `}
              >
                <link.icon className={`w-4 h-4 ${isActive(link.href) ? "text-red-500" : ""}`} />
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-full mx-3"
                  />
                )}
              </button>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-zinc-400 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/5 bg-zinc-950/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-2">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  <button
                    onClick={() => setIsOpen(false)}
                    className={`
                      w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                      flex items-center gap-3
                      ${isActive(link.href) 
                        ? "bg-red-500/10 text-red-500 border border-red-500/20" 
                        : "text-zinc-400 hover:text-white hover:bg-white/5"}
                    `}
                  >
                    <link.icon className="w-4 h-4" />
                    {link.label}
                  </button>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
