import { Container } from "@/components/ui/container";
import { CreditCard, Download, RefreshCw, ShieldCheck } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "256-bit SSL Encryption" },
  { icon: CreditCard, label: "Secure Payments via Stripe" },
  { icon: Download, label: "Instant Digital Delivery" },
  { icon: RefreshCw, label: "14-Day Money-Back Guarantee" },
];

export function TrustBadges() {
  return (
    <div className="border-b border-slate-200 bg-slate-50 py-6 dark:border-slate-800 dark:bg-slate-900/50">
      <Container className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {badges.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-2 text-center text-sm font-medium text-slate-600 dark:text-slate-400"
          >
            <Icon className="h-4 w-4 shrink-0 text-indigo-600" />
            <span>{label}</span>
          </div>
        ))}
      </Container>
    </div>
  );
}
