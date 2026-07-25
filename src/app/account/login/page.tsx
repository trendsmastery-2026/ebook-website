import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { SubmitButton } from "@/components/auth/submit-button";
import { signInWithEmailAction } from "@/lib/auth-actions";
import { Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-16">
      <Card className="w-full max-w-sm p-8">
        <div className="flex justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950">
            <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>
        <h1 className="mt-4 text-center text-xl font-bold text-slate-900 dark:text-white">
          Sign in to your library
        </h1>
        <p className="mt-1 text-center text-sm text-slate-600 dark:text-slate-400">
          We&apos;ll email you a secure link — no password needed.
        </p>

        <form action={signInWithEmailAction} className="mt-6 space-y-4">
          <div>
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </div>
          <SubmitButton>Send magic link</SubmitButton>
        </form>
      </Card>
    </Container>
  );
}
