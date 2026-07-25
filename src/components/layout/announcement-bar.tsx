import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="bg-vermilion py-2 text-center text-xs font-semibold tracking-wide text-paper sm:text-sm">
      <Link href="/contact" className="underline-offset-2 hover:underline">
        Join the scroll — get 15% off your first order with code{" "}
        <span className="font-mono tracking-wider">JIANGHU15</span>
      </Link>
    </div>
  );
}
