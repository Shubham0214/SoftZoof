import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { AuthError, requireAdmin, type AuthResult } from "@backend/lib/auth";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();
  let auth: AuthResult | null = null;
  let forbidden = false;

  try {
    auth = await requireAdmin(cookieStore);
  } catch (err) {
    if (err instanceof AuthError && err.status === 403) {
      forbidden = true;
    } else {
      redirect("/admin/login");
    }
  }

  if (forbidden || !auth) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#111315] px-4 text-center text-[#F7F7F2]">
        <h1 className="font-heading text-2xl font-bold">Access Denied</h1>
        <p className="mt-2 max-w-md text-sm text-[#A4A9AD]">
          Your account does not have administrator privileges. Ask a database
          administrator to set <code>profiles.role = &apos;admin&apos;</code>.
        </p>
        <Link href="/" className="mt-6 text-sm text-[#C8FF48] hover:underline">
          Return to SoftZoof
        </Link>
      </div>
    );
  }

  return <AdminDashboard adminEmail={auth.email} />;
}
