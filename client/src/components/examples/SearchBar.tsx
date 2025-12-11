import SearchBar from "../SearchBar";

export default function SearchBarExample() {
  return (
    <div className="p-8 bg-background min-h-screen flex items-center justify-center">
      <SearchBar onSearch={(q) => console.log("Searching:", q)} />
    </div>
  );
}
