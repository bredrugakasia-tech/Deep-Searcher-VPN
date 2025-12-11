import { useState, useEffect, useCallback } from "react";
import { useLocation, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchResults from "@/components/SearchResults";
import SearchFilters, { SearchCategory } from "@/components/SearchFilters";
import AdBanner from "@/components/AdBanner";
import { SearchResultData } from "@/components/SearchResult";

interface SearchApiResponse {
  results: SearchResultData[];
  query: string;
  category: string;
  page: number;
  totalResults?: number;
}

export default function SearchPage() {
  const searchString = useSearch();
  const [, setLocation] = useLocation();
  const params = new URLSearchParams(searchString);
  const query = params.get("q") || "";
  
  const [category, setCategory] = useState<SearchCategory>("general");

  const searchUrl = `/api/search?q=${encodeURIComponent(query)}&categories=${category}`;
  
  const { data, isLoading, error, refetch } = useQuery<SearchApiResponse>({
    queryKey: [searchUrl],
    enabled: !!query,
    staleTime: 0,
  });

  useEffect(() => {
    if (query) {
      refetch();
    }
  }, [category, refetch, query]);

  const handleSearch = (newQuery: string) => {
    setLocation(`/search?q=${encodeURIComponent(newQuery)}`);
  };

  const handleCategoryChange = (newCategory: SearchCategory) => {
    setCategory(newCategory);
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
            <SearchFilters activeCategory={category} onCategoryChange={handleCategoryChange} />
            
            {query && (
              <p className="text-sm text-muted-foreground mb-4" data-testid="text-results-count">
                {isLoading ? "Searching..." : `Results for "${query}"${data?.totalResults ? ` (${data.totalResults} found)` : ""}`}
              </p>
            )}
            
            <SearchResults 
              results={data?.results || []} 
              isLoading={isLoading} 
              error={error ? "Failed to fetch search results. Please try again." : null}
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
