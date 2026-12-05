import type { Metadata } from "next";
import { SHOW_GPLX_A1 } from "@/lib/features";

export const metadata: Metadata = {
  title: "Account Deletion — JollyD App",
  description: SHOW_GPLX_A1
    ? "Instructions for deleting app data or requesting account deletion for JollyD App applications, including Kuro Anime Live Wallpapers 4K and Ôn Thi GPLX A1."
    : "Instructions for deleting app data or requesting account deletion for JollyD App applications, including Kuro Anime Live Wallpapers 4K.",
};

export default function DeleteAccountLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
