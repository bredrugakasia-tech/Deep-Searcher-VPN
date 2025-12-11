import AdBanner from "../AdBanner";

export default function AdBannerExample() {
  return (
    <div className="p-8 bg-background space-y-8">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Horizontal Banner</p>
        <AdBanner variant="horizontal" />
      </div>
      <div className="flex gap-8">
        <div>
          <p className="text-sm text-muted-foreground mb-2">Square Banner</p>
          <AdBanner variant="square" />
        </div>
      </div>
    </div>
  );
}
