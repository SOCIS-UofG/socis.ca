import { type Metadata } from "next";
import { LostPage } from "@/ui/notices";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <LostPage />;
}
