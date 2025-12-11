import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span className="text-sm">PrivateSearch - Your Privacy Matters</span>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-about">About</a>
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-settings">Settings</a>
          </nav>

          <p className="text-xs text-muted-foreground">
            Powered by SearXNG
          </p>
        </div>
      </div>
    </footer>
  );
}
