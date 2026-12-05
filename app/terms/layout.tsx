import type { Metadata } from "next";
import { SHOW_GPLX_A1 } from "@/lib/features";

export const metadata: Metadata = {
  title: "Terms of Service — JollyD App",
  description: SHOW_GPLX_A1
    ? "Terms of Service and copyright removal policy for JollyD App applications, including Kuro Anime Live Wallpapers 4K and Ôn Thi GPLX A1."
    : "Terms of Service and copyright removal policy for JollyD App applications, including Kuro Anime Live Wallpapers 4K.",
};

export default function TermsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
