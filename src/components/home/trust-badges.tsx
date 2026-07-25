import { Container } from "@/components/ui/container";
import { Clock, Download, Percent, ShieldCheck } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "Encrypted Enquiry Form" },
  { icon: Percent, label: "15% Off Your First Order" },
  { icon: Download, label: "Instant Digital Delivery" },
  { icon: Clock, label: "Real Replies Within 1 Hour" },
];

export function TrustBadges() {
  return (
    <div className="border-b border-gold/10 bg-lacquer-soft py-6">
      <Container className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {badges.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-2 text-center text-sm font-medium text-paper-dim"
          >
            <Icon className="h-4 w-4 shrink-0 text-gold" />
            <span>{label}</span>
          </div>
        ))}
      </Container>
    </div>
  );
}
