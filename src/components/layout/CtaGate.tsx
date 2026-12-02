"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Renders its (server-rendered) children except on the given path prefixes. */
export function CtaGate({ hiddenOn, children }: { hiddenOn: string[]; children: ReactNode }) {
  const pathname = usePathname();
  const hidden = hiddenOn.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  return hidden ? null : children;
}
