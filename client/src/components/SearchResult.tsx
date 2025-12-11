import { ExternalLink, Globe, Image as ImageIcon } from "lucide-react";

export interface SearchResultData {
  id: string;
  title: string;
  url: string;
  snippet: string;
  source?: string;
  date?: string;
  category?: string;
  thumbnail?: string;
}

interface SearchResultProps {
  result: SearchResultData;
}

export default function SearchResult({ result }: SearchResultProps) {
  const hostname = (() => {
    try {
      return new URL(result.url).hostname;
    } catch {
      return result.url;
    }
  })();

  return (
    <article className="group py-4 first:pt-0 last:pb-0" data-testid={`result-item-${result.id}`}>
      <a 
        href={result.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="block space-y-1"
      >
        <div className="flex items-start gap-3">
          {result.thumbnail && (
            <div className="shrink-0 w-24 h-16 bg-muted rounded-md overflow-hidden">
              <img 
                src={result.thumbnail} 
                alt=""
                className="w-full h-full object-cover"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Globe className="w-3 h-3 shrink-0" />
              <span className="font-mono truncate">{hostname}</span>
              {result.source && (
                <>
                  <span className="text-border">|</span>
                  <span className="truncate">{result.source}</span>
                </>
              )}
            </div>
            
            <h3 className="text-lg font-semibold text-primary group-hover:underline flex items-center gap-2 line-clamp-1">
              {result.title}
              <ExternalLink className="w-3 h-3 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            
            <p className="text-foreground/80 line-clamp-2">
              {result.snippet}
            </p>
            
            {result.date && (
              <span className="text-xs text-muted-foreground">{result.date}</span>
            )}
          </div>
        </div>
      </a>
    </article>
  );
}
