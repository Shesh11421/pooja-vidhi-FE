import { Suspense } from "react";
import ResetPasswordForm from "@/components/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-ink-soft">Loading…</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
