import type { Metadata } from "next";
import { SHOW_GPLX_A1 } from "@/lib/features";

export const metadata: Metadata = {
  title: "Apps — JollyD App",
  description: SHOW_GPLX_A1
    ? "Explore Android apps developed by JollyD App, including Ôn Thi GPLX A1 and Kuro Anime Live Wallpapers 4K."
    : "Explore Android apps developed by JollyD App, including Kuro Anime Live Wallpapers 4K.",
};

export default function AppsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
