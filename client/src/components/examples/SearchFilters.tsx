import { useState } from "react";
import SearchFilters, { SearchCategory } from "../SearchFilters";

export default function SearchFiltersExample() {
  const [category, setCategory] = useState<SearchCategory>("general");
  
  return (
    <div className="p-8 bg-background max-w-2xl">
      <SearchFilters activeCategory={category} onCategoryChange={setCategory} />
      <p className="text-muted-foreground text-sm">Active: {category}</p>
    </div>
  );
}
