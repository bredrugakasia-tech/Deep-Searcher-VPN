import { Shield, Lock, Eye, Server, Fingerprint, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const badges = [
  { icon: Shield, label: "No Tracking", desc: "We never track your searches" },
  { icon: Lock, label: "Encrypted", desc: "All connections are secure" },
  { icon: Eye, label: "No Logs", desc: "Search history is never stored" },
  { icon: Fingerprint, label: "Anonymous", desc: "No personal data collected" },
  { icon: Server, label: "VPN Ready", desc: "Enhanced privacy protection" },
  { icon: Globe, label: "Multi-Source", desc: "Results from many engines" },
];

export default function PrivacyBadges() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {badges.map(({ icon: Icon, label, desc }) => (
        <Card key={label} className="bg-card/50 border-card-border">
          <CardContent className="p-4 text-center">
            <Icon className="w-8 h-8 mx-auto mb-2 text-primary" />
            <h3 className="font-semibold text-sm">{label}</h3>
            <p className="text-xs text-muted-foreground mt-1">{desc}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
