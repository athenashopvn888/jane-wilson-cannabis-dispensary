import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Amesbury Cannabis In-Store Flower Display",
  description: "Operational in-store flower menu display for Amesbury Cannabis Dispensary.",
  robots: { index: false, follow: false },
};

export default function TvLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
