import type { Metadata } from "next";
import { SHOW_GPLX_A1 } from "@/lib/features";

export const metadata: Metadata = {
  title: "Privacy Policy — JollyD App",
  description: SHOW_GPLX_A1
    ? "Privacy Policy for applications developed by JollyD App, including Kuro Anime Live Wallpapers 4K and Ôn Thi GPLX A1."
    : "Privacy Policy for applications developed by JollyD App, including Kuro Anime Live Wallpapers 4K.",
};

export default function PrivacyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
