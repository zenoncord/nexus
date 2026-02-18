import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes"; // Assuming shared routes export 'api' structure
import { ScriptBloxScriptSchema } from "@shared/schema";
import { z } from "zod";

// Types for Script Responses
export type Script = z.infer<typeof ScriptBloxScriptSchema>;
export interface ScriptResponse {
  result: {
    scripts: Script[];
    totalScripts: number;
    totalPages: number;
  };
}

interface ScriptSearchParams {
  q?: string;
  page?: number;
  mode?: string;
  sort?: string;
  order?: string;
}

// Stats Types
export interface StatsResponse {
  totalCommandsUsed: number;
  totalScriptsViewed: number;
  lastUpdated: string;
}

// Hook to fetch scripts
export function useScripts(params: ScriptSearchParams = {}) {
  const queryKey = ["scripts", params];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      // Build query string manually since we might not have the helper fully integrated yet or standard fetch
      const searchParams = new URLSearchParams();
      if (params.q) searchParams.set("q", params.q);
      if (params.page) searchParams.set("page", params.page.toString());
      if (params.mode) searchParams.set("mode", params.mode);
      if (params.sort) searchParams.set("sort", params.sort);
      if (params.order) searchParams.set("order", params.order);

      const res = await fetch(`/api/scripts?${searchParams.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch scripts");
      
      const data = await res.json();
      // Validate with Zod if needed, or cast for now
      return data as ScriptResponse;
    },
    placeholderData: (previousData) => previousData, // Keep previous data while fetching new page
  });
}

// Hook to fetch stats
export function useStats() {
  return useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const res = await fetch("/api/stats");
      if (!res.ok) throw new Error("Failed to fetch stats");
      return await res.json() as StatsResponse;
    },
  });
}

// Hook to increment stats (view or command)
export function useIncrementStat() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (type: "command" | "view") => {
      const res = await fetch("/api/stats/increment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type }),
      });
      if (!res.ok) throw new Error("Failed to increment stat");
      return await res.json();
    },
    onSuccess: () => {
      // Invalidate stats query to refresh the dashboard numbers
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}
