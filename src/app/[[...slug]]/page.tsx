import { Suspense } from "react";
import { ClientAppShell } from "./ClientAppShell";

function LoadingSession() {
  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans flex items-center justify-center">
      <span className="font-display text-sm tracking-[0.2em] uppercase text-vls-red">Loading Session</span>
    </div>
  );
}

export default function CatchAllPage() {
  return (
    <Suspense fallback={<LoadingSession />}>
      <ClientAppShell />
    </Suspense>
  );
}
