import type { Metadata } from "next";
import { SHOW_GPLX_A1 } from "@/lib/features";

export const metadata: Metadata = {
  title: "Support — JollyD App",
  description: SHOW_GPLX_A1
    ? "Support center, bug reporting, and FAQs for JollyD App applications including Kuro Anime Live Wallpapers 4K and Ôn Thi GPLX A1."
    : "Support center, bug reporting, and FAQs for JollyD App applications including Kuro Anime Live Wallpapers 4K.",
};

export default function SupportLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
