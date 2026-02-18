
import { z } from 'zod';
import { insertStatsSchema, stats, ScriptBloxScriptSchema } from './schema';

export const api = {
  stats: {
    get: {
      method: 'GET' as const,
      path: '/api/stats' as const,
      responses: {
        200: z.custom<typeof stats.$inferSelect>(),
      },
    },
    increment: {
      method: 'POST' as const,
      path: '/api/stats/increment' as const,
      input: z.object({ type: z.enum(['command', 'view']) }),
      responses: {
        200: z.custom<typeof stats.$inferSelect>(),
      },
    },
  },
  scripts: {
    list: {
      method: 'GET' as const,
      path: '/api/scripts' as const,
      input: z.object({
        q: z.string().optional(),
        page: z.coerce.number().default(1),
        mode: z.string().default('free'),
        sort: z.string().default('createdAt'), // 'createdAt' | 'views'
        order: z.string().default('desc'),
      }),
      responses: {
        200: z.object({
          result: z.object({
            scripts: z.array(ScriptBloxScriptSchema),
            totalScripts: z.number(),
            totalPages: z.number(),
          })
        }),
      },
    }
  }
};
