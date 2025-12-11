import { SearchResult, SearchResponse } from "@shared/schema";

const SEARXNG_INSTANCES = [
  "https://searx.be",
  "https://search.bus-hit.me", 
  "https://priv.au",
  "https://searx.tiekoetter.com",
  "https://search.sapti.me",
];

interface SearXNGResult {
  title: string;
  url: string;
  content?: string;
  engine?: string;
  publishedDate?: string;
  thumbnail?: string;
  category?: string;
}

interface SearXNGResponse {
  results: SearXNGResult[];
  query: string;
  number_of_results?: number;
}

async function fetchFromInstance(instance: string, query: string, categories: string, page: number): Promise<SearXNGResponse | null> {
  try {
    const params = new URLSearchParams({
      q: query,
      format: "json",
      categories: categories,
      pageno: String(page),
    });

    const response = await fetch(`${instance}/search?${params}`, {
      headers: {
        "Accept": "application/json",
        "User-Agent": "PrivateSearch/1.0",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.log(`SearXNG instance ${instance} failed:`, error);
    return null;
  }
}

export async function searchSearXNG(query: string, categories: string = "general", page: number = 1): Promise<SearchResponse> {
  let lastError: Error | null = null;

  for (const instance of SEARXNG_INSTANCES) {
    const response = await fetchFromInstance(instance, query, categories, page);
    
    if (response && response.results) {
      const results: SearchResult[] = response.results.map((r, index) => ({
        id: `${index}-${Date.now()}`,
        title: r.title || "Untitled",
        url: r.url || "#",
        snippet: r.content || "",
        source: r.engine,
        date: r.publishedDate ? formatDate(r.publishedDate) : undefined,
        category: r.category,
        thumbnail: r.thumbnail,
      }));

      return {
        results,
        query,
        category: categories,
        page,
        totalResults: response.number_of_results,
      };
    }
  }

  return {
    results: [],
    query,
    category: categories,
    page,
  };
}

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  } catch {
    return dateStr;
  }
}
