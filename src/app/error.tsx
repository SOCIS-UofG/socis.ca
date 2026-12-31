"use client";

import { BrokenPage } from "@/ui/notices";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <BrokenPage onRetry={reset} />;
}
