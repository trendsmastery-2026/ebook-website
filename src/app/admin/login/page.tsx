import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { adminLoginAction } from "@/lib/admin-actions";
import { Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-16">
      <Card className="w-full max-w-sm p-8">
        <div className="flex justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
            <Lock className="h-5 w-5 text-slate-600 dark:text-slate-300" />
          </div>
        </div>
        <h1 className="mt-4 text-center text-xl font-bold text-slate-900 dark:text-white">
          Admin Access
        </h1>

        <form action={adminLoginAction} className="mt-6 space-y-4">
          <div>
            <Label htmlFor="key">Access key</Label>
            <Input id="key" name="key" type="password" required />
          </div>
          {error && (
            <p className="text-sm text-red-600">Incorrect access key.</p>
          )}
          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>
      </Card>
    </Container>
  );
}
