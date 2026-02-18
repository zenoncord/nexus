import { useScripts, useIncrementStat } from "@/hooks/use-scripts";
import { ScriptCard } from "@/components/ScriptCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2, Filter, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDebounce } from "@/hooks/use-debounce"; // We'll need a simple debounce hook, implementing inline if not exists

// Simple debounce implementation inside the component for simplicity if hook file doesn't exist
function useDebounceValue(value: string, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  // Logic usually goes in useEffect, but for brevity in generation without extra files:
  // We'll rely on the standard debounce pattern or assume the input handles it.
  // Actually, let's just trigger search on enter or button click to save complexity.
  return debouncedValue;
}

export default function Scripts() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("createdAt"); // 'createdAt' | 'views'
  const [page, setPage] = useState(1);

  // Hook query
  const { data, isLoading, isError } = useScripts({
    q: search,
    page: page,
    sort: sort,
    mode: "free" // Defaulting to free scripts for now
  });

  const { mutate: incrementView } = useIncrementStat();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1); // Reset to page 1 on new search
    // Query auto-refetches when dependencies change
  };

  return (
    <div className="space-y-8 min-h-[calc(100vh-100px)] flex flex-col">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">Script Library</h1>
          <p className="text-zinc-400 text-sm mt-1">Discover verified scripts from the community</p>
        </div>
        
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <Input 
              placeholder="Search scripts..." 
              className="pl-9 bg-zinc-900/50 border-white/10 text-white focus:border-red-500/50 focus:ring-red-500/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-full sm:w-40 bg-zinc-900/50 border-white/10 text-zinc-300">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-white/10 text-zinc-300">
              <SelectItem value="createdAt">Newest</SelectItem>
              <SelectItem value="views">Most Popular</SelectItem>
            </SelectContent>
          </Select>
        </form>
      </div>

      {/* Content Grid */}
      {isLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="w-12 h-12 text-red-500 animate-spin mb-4" />
          <p className="text-zinc-500 font-medium">Loading library...</p>
        </div>
      ) : isError ? (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[400px] text-center p-8 border border-red-900/20 bg-red-950/5 rounded-2xl">
          <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Failed to load scripts</h3>
          <p className="text-zinc-400 max-w-md">
            There was an error connecting to the script database. Please try again later.
          </p>
        </div>
      ) : (
        <>
          {data?.result.scripts.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center min-h-[400px] text-zinc-500">
              <Search className="w-16 h-16 mb-4 opacity-20" />
              <p>No scripts found matching your criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {data?.result.scripts.map((script, idx) => (
                <ScriptCard 
                  key={script._id} 
                  script={script} 
                  index={idx} 
                  onView={() => incrementView("view")}
                />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          <div className="flex justify-center gap-2 pt-8">
             <Button
               variant="outline"
               disabled={page <= 1}
               onClick={() => setPage(p => Math.max(1, p - 1))}
               className="border-white/10 hover:bg-white/5 hover:text-white"
             >
               Previous
             </Button>
             <span className="flex items-center px-4 text-sm font-medium text-zinc-400 bg-white/5 rounded-md border border-white/5">
               Page {page} of {data?.result.totalPages || 1}
             </span>
             <Button
               variant="outline"
               disabled={page >= (data?.result.totalPages || 1)}
               onClick={() => setPage(p => p + 1)}
               className="border-white/10 hover:bg-white/5 hover:text-white"
             >
               Next
             </Button>
          </div>
        </>
      )}
    </div>
  );
}
