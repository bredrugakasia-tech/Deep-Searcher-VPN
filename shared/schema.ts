import { z } from "zod";

export const searchQuerySchema = z.object({
  q: z.string().min(1),
  categories: z.string().optional().default("general"),
  page: z.number().optional().default(1),
});

export type SearchQuery = z.infer<typeof searchQuerySchema>;

export interface SearchResult {
  id: string;
  title: string;
  url: string;
  snippet: string;
  source?: string;
  date?: string;
  category?: string;
  thumbnail?: string;
}

export interface SearchResponse {
  results: SearchResult[];
  query: string;
  category: string;
  page: number;
  totalResults?: number;
}
