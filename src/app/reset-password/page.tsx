import Link from "next/link";

export default function ResetPasswordPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">
        Password reset unavailable
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        Email delivery has not been configured for password reset links. If you
        can sign in, change your password from your account settings.
      </p>
      <Link
        href="/change-password"
        className="mt-8 inline-block bg-cinnabar px-5 py-3 text-center text-sm font-semibold text-white"
      >
        Change password
      </Link>
      <p className="mt-6 text-center text-sm text-ink-soft">
        <Link href="/login" className="font-semibold text-cinnabar">
          Back to login
        </Link>
      </p>
    </div>
  );
}
