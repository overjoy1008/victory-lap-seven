"use client";

import dynamic from "next/dynamic";

const ClientOnlyApp = dynamic(() => import("@/App"), {
  ssr: false,
});

export function ClientAppShell() {
  return <ClientOnlyApp />;
}
