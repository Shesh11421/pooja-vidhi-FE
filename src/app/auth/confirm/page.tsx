"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ROLE_HOME, type Role } from "@/lib/auth";

type VerificationState = "loading" | "success" | "error";

function ConfirmEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { verifyEmail } = useAuth();
  const [state, setState] = useState<VerificationState>("loading");
  const [message, setMessage] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const startedToken = useRef<string | null>(null);
  const token = searchParams.get("token");
  const emailVerification = searchParams.get("emailVerification");
  const redirectedFromBackend = emailVerification === "success";

  useEffect(() => {
    if (emailVerification === "success") {
      setState("success");
      return;
    }
    if (emailVerification === "invalid") {
      setMessage("This verification link is invalid or has expired.");
      setState("error");
      return;
    }
    if (!token) {
      setMessage("This verification link is missing its token.");
      setState("error");
      return;
    }
    if (startedToken.current === token) return;

    startedToken.current = token;
    let active = true;

    void verifyEmail(token).then((result) => {
      if (!active) return;
      if (result.error || !result.user) {
        setMessage(result.error ?? "We couldn't verify this email address.");
        setState("error");
        return;
      }

      setRole(result.user.role);
      setState("success");
    });

    return () => {
      active = false;
    };
  }, [emailVerification, token, verifyEmail]);

  useEffect(() => {
    if (state !== "success" || !role) return;
    const timeout = window.setTimeout(() => {
      router.replace(ROLE_HOME[role]);
    }, 1400);
    return () => window.clearTimeout(timeout);
  }, [role, router, state]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col justify-center px-4 py-16 sm:px-6">
      <section
        aria-live="polite"
        className="border border-line bg-surface px-6 py-10 text-center shadow-sm sm:px-10"
      >
        <div
          aria-hidden="true"
          className={`mx-auto flex size-16 items-center justify-center rounded-full ${
            state === "error"
              ? "bg-cinnabar/10 text-cinnabar"
              : "bg-leaf/10 text-leaf"
          }`}
        >
          {state === "loading" ? (
            <span className="size-7 animate-spin rounded-full border-2 border-current border-r-transparent" />
          ) : state === "success" ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-8"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m5 12.5 4.5 4.5L19 7.5"
              />
            </svg>
          ) : (
            <span className="font-display text-3xl font-semibold">!</span>
          )}
        </div>

        <h1 className="mt-6 font-display text-3xl font-semibold text-ink">
          {state === "loading"
            ? "Verifying your email"
            : state === "success"
              ? "Email verified!"
              : "Verification link unavailable"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink-soft">
          {state === "loading"
            ? "Please wait while we confirm your account."
            : state === "success"
              ? redirectedFromBackend
                ? "Your email has been verified. You can now sign in."
                : "Your account is ready. Taking you to your account now…"
              : message}
        </p>

        {state === "success" && redirectedFromBackend && (
          <div className="mt-7">
            <Link
              href="/login"
              className="bg-cinnabar px-5 py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep"
            >
              Go to login
            </Link>
          </div>
        )}

        {state === "error" && (
          <div className="mt-7 flex flex-col items-center gap-3">
            <Link
              href="/register"
              className="bg-cinnabar px-5 py-3 text-sm font-semibold text-white hover:bg-cinnabar-deep"
            >
              Create an account
            </Link>
            <Link
              href="/login"
              className="text-sm font-semibold text-cinnabar hover:underline"
            >
              Go to login
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

export default function ConfirmEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-ink-soft">
          Loading verification…
        </div>
      }
    >
      <ConfirmEmailContent />
    </Suspense>
  );
}
