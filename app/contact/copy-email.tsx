"use client";

import { useEffect, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="email-actions flex flex-wrap items-center gap-x-4 gap-y-1">
      <a className="text-link" href={"mailto:" + email}>{email}</a>
      <button className="copy-email" type="button" onClick={copy}>
        {status === "copied" ? "Copied" : "Copy email"}
      </button>
      <output className={status === "manual" ? "basis-full text-sm" : "sr-only"}>
        {status === "manual" ? "Clipboard unavailable. Select and copy the email address manually." :
          status === "copied" ? "Email address copied." : ""}
      </output>
    </div>
  );
}
