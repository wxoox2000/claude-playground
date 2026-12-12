"use client"; // Error boundaries must be Client Components

import { LoadErrorAlert } from "@/components/load-error-alert";

export default function Error() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <LoadErrorAlert />
    </div>
  );
}
