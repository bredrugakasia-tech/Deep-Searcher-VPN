import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchResults from "@/components/SearchResults";
import SearchFilters, { SearchCategory } from "@/components/SearchFilters";
import AdBanner from "@/components/AdBanner";
import { SearchResultData } from "@/components/SearchResult";

// todo: remove mock functionality - replace with real API calls
const mockSearch = async (query: string, category: SearchCategory): Promise<SearchResultData[]> => {
  await new Promise(r => setTimeout(r, 800));
  
  return [
    {
      id: "1",
      title: `${query} - Privacy Guide & Best Practices`,
      url: `https://privacy-guide.org/${query.toLowerCase().replace(/\s/g, '-')}`,
      snippet: `Comprehensive guide about ${query}. Learn how to protect your privacy online and browse securely without being tracked.`,
      source: "Privacy Guide",
      date: "2 days ago"
    },
    {
      id: "2",
      title: `Understanding ${query} for Better Security`,
      url: `https://security-blog.com/articles/${query.toLowerCase().replace(/\s/g, '-')}`,
      snippet: `Deep dive into ${query} and how it affects your online security. Tips and tricks for staying anonymous online.`,
      source: "Security Blog",
      date: "1 week ago"
    },
    {
      id: "3",
      title: `${query}: Complete Tutorial`,
      url: `https://tutorials.example.com/${query.toLowerCase().replace(/\s/g, '-')}`,
      snippet: `Step-by-step tutorial covering everything you need to know about ${query}. Perfect for beginners and advanced users alike.`,
      date: "3 days ago"
    },
    {
      id: "4",
      title: `Top 10 Resources for ${query}`,
      url: `https://resources.io/top-10/${query.toLowerCase().replace(/\s/g, '-')}`,
      snippet: `Curated list of the best resources for ${query}. Includes tools, guides, and community recommendations.`,
      source: "Resources.io",
      date: "5 days ago"
    },
    {
      id: "5",
      title: `${query} FAQ - Common Questions Answered`,
      url: `https://faq.example.org/${query.toLowerCase().replace(/\s/g, '-')}`,
      snippet: `Frequently asked questions about ${query}. Get quick answers to the most common queries from experts.`,
      date: "1 day ago"
    },
  ];
};

export default function SearchPage() {
  const searchString = useSearch();
  const [, setLocation] = useLocation();
  const params = new URLSearchParams(searchString);
  const query = params.get("q") || "";
  
  const [category, setCategory] = useState<SearchCategory>("general");
  const [results, setResults] = useState<SearchResultData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (query) {
      setIsLoading(true);
      setError(null);
      mockSearch(query, category)
        .then(setResults)
        .catch(() => setError("Failed to fetch search results. Please try again."))
        .finally(() => setIsLoading(false));
    }
  }, [query, category]);

  const handleSearch = (newQuery: string) => {
    setLocation(`/search?q=${encodeURIComponent(newQuery)}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header 
        showSearch 
        onSearch={handleSearch} 
        isSearching={isLoading}
        currentQuery={query}
      />

      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="mb-4">
          <AdBanner variant="horizontal" className="mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          <div>
            <SearchFilters activeCategory={category} onCategoryChange={setCategory} />
            
            {query && (
              <p className="text-sm text-muted-foreground mb-4" data-testid="text-results-count">
                {isLoading ? "Searching..." : `Results for "${query}"`}
              </p>
            )}
            
            <SearchResults 
              results={results} 
              isLoading={isLoading} 
              error={error}
              query={query}
            />
          </div>

          <aside className="hidden lg:block space-y-4">
            <AdBanner variant="square" />
            <AdBanner variant="square" />
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
