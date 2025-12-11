import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Globe, Image, Video, FileText, Newspaper } from "lucide-react";

export type SearchCategory = "general" | "images" | "videos" | "files" | "news";

interface SearchFiltersProps {
  activeCategory: SearchCategory;
  onCategoryChange: (category: SearchCategory) => void;
}

const categories = [
  { id: "general" as const, label: "Web", icon: Globe },
  { id: "images" as const, label: "Images", icon: Image },
  { id: "videos" as const, label: "Videos", icon: Video },
  { id: "news" as const, label: "News", icon: Newspaper },
  { id: "files" as const, label: "Files", icon: FileText },
];

export default function SearchFilters({ activeCategory, onCategoryChange }: SearchFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-border pb-4 mb-4" data-testid="search-filters">
      {categories.map(({ id, label, icon: Icon }) => (
        <Button
          key={id}
          variant={activeCategory === id ? "default" : "ghost"}
          size="sm"
          onClick={() => onCategoryChange(id)}
          data-testid={`filter-${id}`}
        >
          <Icon className="w-4 h-4 mr-1" />
          {label}
        </Button>
      ))}
    </div>
  );
}
