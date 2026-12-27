"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/marketing");
  }, [router]);

  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center"
      style={{ color: "var(--semantic-text-secondary)" }}
    >
      <p className="m-0 text-[13px]">Redirecting to CoreOps Marketing Dashboard…</p>
      <Link
        href="/marketing"
        className="tactile-btn px-3.5 py-1.5 text-[12px] font-semibold no-underline"
        style={{
          backgroundColor: "var(--semantic-brand-primary)",
          color: "var(--semantic-text-inverse)",
          borderRadius: "var(--primitive-radius-dialog)",
        }}
      >
        Open Marketing
      </Link>
    </div>
  );
}
