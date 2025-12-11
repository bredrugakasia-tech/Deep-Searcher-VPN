import { useState } from "react";
import { useLocation } from "wouter";
import SearchBar from "@/components/SearchBar";
import PrivacyBadges from "@/components/PrivacyBadges";
import Footer from "@/components/Footer";
import AdBanner from "@/components/AdBanner";

export default function Home() {
  const [, setLocation] = useLocation();

  const handleSearch = (query: string) => {
    setLocation(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <SearchBar onSearch={handleSearch} />
        
        <div className="mt-12 w-full max-w-5xl">
          <PrivacyBadges />
        </div>

        <div className="mt-12">
          <AdBanner variant="horizontal" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
