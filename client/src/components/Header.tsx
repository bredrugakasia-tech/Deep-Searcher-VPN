import { Shield, Lock, Server } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import SearchBar from "./SearchBar";
import { Link } from "wouter";

interface HeaderProps {
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  isSearching?: boolean;
  currentQuery?: string;
}

export default function Header({ showSearch = false, onSearch, isSearching, currentQuery }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-primary shrink-0">
          <Shield className="w-6 h-6" />
          <span className="font-bold text-lg hidden sm:inline">PrivateSearch</span>
        </Link>

        {showSearch && onSearch && (
          <div className="flex-1 max-w-2xl">
            <SearchBar 
              onSearch={onSearch} 
              isLoading={isSearching} 
              compact 
              initialQuery={currentQuery}
            />
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          <Badge variant="outline" className="hidden md:flex gap-1 items-center">
            <Lock className="w-3 h-3" />
            <span>Encrypted</span>
          </Badge>
          <Badge variant="secondary" className="flex gap-1 items-center">
            <Server className="w-3 h-3" />
            <span className="hidden sm:inline">VPN Ready</span>
          </Badge>
        </div>
      </div>
    </header>
  );
}
