"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleEventInterest } from "@/app/(dashboard)/_actions/event-rsvp";
import { toast } from "@/components/ui/toast";

export function EventRsvpButton({
  eventSlug,
  initialInterested,
  initialCount,
}: {
  eventSlug: string;
  initialInterested: boolean;
  initialCount: number;
}) {
  const [interested, setInterested] = useState(initialInterested);
  const [count, setCount] = useState(initialCount);
  const [pending, start] = useTransition();
  const router = useRouter();

  function toggle() {
    const next = !interested;
    setInterested(next);
    setCount((c) => c + (next ? 1 : -1));
    start(async () => {
      const res = await toggleEventInterest(eventSlug);
      if ("error" in res && res.error) {
        // revertir si falló (p. ej. sesión caducada)
        setInterested(!next);
        setCount((c) => c + (next ? -1 : 1));
      } else if (next) {
        toast("¡Apuntado! Lo verás en tu panel");
      }
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      className={
        interested
          ? "mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-700 transition hover:bg-cyan-100 disabled:opacity-60"
          : "mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
      }
    >
      {interested ? "✓ Apuntado" : "Me interesa"}
      <span className="font-mono text-xs opacity-75">
        · {count} {count === 1 ? "interesado" : "interesados"}
      </span>
    </button>
  );
}
