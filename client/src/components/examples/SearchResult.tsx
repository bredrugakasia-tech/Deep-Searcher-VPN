import SearchResult from "../SearchResult";

export default function SearchResultExample() {
  // todo: remove mock functionality
  const mockResult = {
    id: "1",
    title: "Privacy-Focused Search Engines - Complete Guide 2024",
    url: "https://example.com/privacy-search-engines",
    snippet: "Discover the best privacy-focused search engines that protect your data and don't track your searches. Learn how to browse anonymously online.",
    source: "Example Blog",
    date: "2 days ago"
  };

  return (
    <div className="p-8 bg-background max-w-2xl">
      <SearchResult result={mockResult} />
    </div>
  );
}
