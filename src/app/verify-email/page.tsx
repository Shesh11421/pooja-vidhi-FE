"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const message = searchParams.get("message") || "Check Your Email";
  const details =
    searchParams.get("details") ||
    (email
      ? `We've sent a verification link to "${email}". Please check your inbox and click the link to verify your account.`
      : "Please check your inbox and click the verification link to verify your account.");

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col justify-center px-4 py-16 sm:px-6">
      <section
        aria-labelledby="check-email-title"
        className="border border-line bg-surface px-6 py-10 text-center shadow-sm sm:px-10"
      >
        <div
          aria-hidden="true"
          className="mx-auto flex size-16 items-center justify-center rounded-full bg-marigold/15 text-cinnabar"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-8"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5v10.5H3.75zM4.5 7.5 12 13l7.5-5.5"
            />
          </svg>
        </div>
        <h1
          id="check-email-title"
          className="mt-6 break-words font-display text-3xl font-semibold text-ink"
        >
          {message}
        </h1>
        <p className="mt-4 break-words text-sm leading-6 text-ink-soft">
          {details}
        </p>
        <p className="mt-6 text-sm text-ink-soft">
          Once verified, you can sign in to your account.
        </p>
        <Link
          href="/login"
          className="mt-7 inline-block text-sm font-semibold text-cinnabar hover:underline"
        >
          Go to login
        </Link>
      </section>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-ink-soft">Loading…</div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
