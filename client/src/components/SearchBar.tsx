import { useState } from "react";
import { Search, Shield, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
  compact?: boolean;
  initialQuery?: string;
}

export default function SearchBar({ onSearch, isLoading = false, compact = false, initialQuery = "" }: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full max-w-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search privately..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 h-10 bg-card border-card-border"
            data-testid="input-search-compact"
          />
        </div>
        <Button type="submit" disabled={isLoading} data-testid="button-search-compact">
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Search"}
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-2 text-primary">
          <Shield className="w-12 h-12" />
          <h1 className="text-4xl font-bold tracking-tight">PrivateSearch</h1>
        </div>
        
        <p className="text-muted-foreground text-center max-w-md">
          Search the web privately. No tracking, no logs, no data collection.
        </p>

        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search privately..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 pr-4 h-14 text-lg bg-card border-card-border rounded-xl"
            data-testid="input-search-main"
          />
        </div>

        <Button 
          type="submit" 
          size="lg" 
          disabled={isLoading}
          className="min-w-[160px]"
          data-testid="button-search-main"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
              Searching...
            </>
          ) : (
            <>
              <Search className="w-4 h-4 mr-2" />
              Deep Search
            </>
          )}
        </Button>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Shield className="w-3 h-3" /> No Tracking
          </span>
          <span className="flex items-center gap-1">
            <Shield className="w-3 h-3" /> Encrypted
          </span>
          <span className="flex items-center gap-1">
            <Shield className="w-3 h-3" /> Anonymous
          </span>
        </div>
      </div>
    </form>
  );
}
