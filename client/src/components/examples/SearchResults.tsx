import SearchResults from "../SearchResults";

export default function SearchResultsExample() {
  // todo: remove mock functionality
  const mockResults = [
    {
      id: "1",
      title: "Privacy-Focused Search Engines - Complete Guide",
      url: "https://example.com/privacy-search",
      snippet: "Discover the best privacy-focused search engines that protect your data and don't track your searches.",
      source: "Tech Blog",
      date: "2 days ago"
    },
    {
      id: "2",
      title: "How to Browse Anonymously Online",
      url: "https://privacy-guide.org/anonymous-browsing",
      snippet: "Learn the essential techniques for anonymous browsing including VPNs, Tor, and privacy-respecting search engines.",
      source: "Privacy Guide",
      date: "1 week ago"
    },
    {
      id: "3",
      title: "SearXNG: The Open Source Meta Search Engine",
      url: "https://searxng.org/docs",
      snippet: "SearXNG is a free metasearch engine that aggregates results from various search services without tracking users.",
      date: "3 days ago"
    }
  ];

  return (
    <div className="p-8 bg-background max-w-2xl">
      <SearchResults results={mockResults} />
    </div>
  );
}
