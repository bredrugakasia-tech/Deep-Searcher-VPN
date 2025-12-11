import SearchResult, { SearchResultData } from "./SearchResult";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, AlertCircle } from "lucide-react";

interface SearchResultsProps {
  results: SearchResultData[];
  isLoading?: boolean;
  error?: string | null;
  query?: string;
}

function ResultSkeleton() {
  return (
    <div className="py-4 space-y-2">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-6 w-full max-w-md" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
}

export default function SearchResults({ results, isLoading, error, query }: SearchResultsProps) {
  if (isLoading) {
    return (
      <div className="space-y-2 divide-y divide-border">
        <ResultSkeleton />
        <ResultSkeleton />
        <ResultSkeleton />
        <ResultSkeleton />
        <ResultSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <AlertCircle className="w-12 h-12 text-destructive mb-4" />
        <h3 className="text-lg font-semibold mb-2">Search Error</h3>
        <p className="text-muted-foreground max-w-md">{error}</p>
      </div>
    );
  }

  if (results.length === 0 && query) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Search className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No results found</h3>
        <p className="text-muted-foreground max-w-md">
          Try different keywords or check your spelling.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border" data-testid="search-results-list">
      {results.map((result) => (
        <SearchResult key={result.id} result={result} />
      ))}
    </div>
  );
}
