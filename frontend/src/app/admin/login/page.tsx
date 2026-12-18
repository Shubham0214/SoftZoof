"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Lock } from "lucide-react";
import { createBrowserSupabaseClient, isSupabaseConfigured } from "@backend/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const configured = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) {
      toast.error("Supabase environment variables are not configured yet.");
      return;
    }
    setLoading(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("Signed in");
      router.push("/admin");
      router.refresh();
    } catch {
      toast.error("Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111315] px-4 text-[#F7F7F2]">
      <div className="w-full max-w-md rounded-2xl border border-[#272B30] bg-[#1A1D20] p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8FF48] text-[#111315]">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-heading text-xl font-bold">SoftZoof Admin</h1>
            <p className="font-mono text-xs text-[#777B7B]">
              Authorized Studio Access Only
            </p>
          </div>
        </div>

        {!configured && (
          <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
            Supabase is not configured in <code>frontend/.env.local</code>. Add{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
            <code>SUPABASE_SERVICE_ROLE_KEY</code> to enable admin sign-in.
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="admin-email" className="text-[#C9CDD1]">
              Admin Email
            </Label>
            <Input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@softzoof.com"
              className="border-[#272B30] bg-[#111315] text-[#F7F7F2] placeholder:text-[#777B7B]"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="admin-password" className="text-[#C9CDD1]">
              Password
            </Label>
            <Input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="border-[#272B30] bg-[#111315] text-[#F7F7F2] placeholder:text-[#777B7B]"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={loading || !configured}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Signing in...
              </>
            ) : (
              "Sign In to Dashboard"
            )}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-[#A4A9AD] hover:text-[#C8FF48]">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
