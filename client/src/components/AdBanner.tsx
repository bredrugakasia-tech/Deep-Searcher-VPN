import { Badge } from "@/components/ui/badge";

interface AdBannerProps {
  variant?: "horizontal" | "vertical" | "square";
  className?: string;
}

export default function AdBanner({ variant = "horizontal", className = "" }: AdBannerProps) {
  // todo: remove mock functionality - connect to real ad network
  const sizes = {
    horizontal: "h-[90px] w-full max-w-[728px]",
    vertical: "h-[600px] w-[300px]",
    square: "h-[250px] w-[300px]"
  };

  return (
    <div 
      className={`relative bg-card border border-card-border rounded-lg flex items-center justify-center ${sizes[variant]} ${className}`}
      data-testid={`ad-banner-${variant}`}
    >
      <Badge variant="outline" className="absolute top-2 right-2 text-xs">
        Sponsored
      </Badge>
      <div className="text-center text-muted-foreground">
        <p className="text-sm">Ad Space</p>
        <p className="text-xs">Privacy-Respecting Ads</p>
      </div>
    </div>
  );
}
