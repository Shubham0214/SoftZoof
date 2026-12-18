import type { Profile } from "../types/domain";
import {
  createServerSupabaseClient,
  isSupabaseConfigured,
  type CookieStoreAdapter,
} from "./supabase";

export interface AuthResult {
  userId: string;
  email: string;
  profile: Profile;
}

/**
 * Reads the current authenticated user and their profile from Supabase.
 * Returns null if unauthenticated or if Supabase is not configured.
 */
export async function getAuthenticatedProfile(
  cookieStore: CookieStoreAdapter
): Promise<AuthResult | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = createServerSupabaseClient(cookieStore);
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  if (profileError || !profile) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email ?? profile.email,
    profile,
  };
}

/**
 * Enforces that the caller is authenticated AND holds the 'admin' role.
 * Throws a structured error with HTTP status code on failure.
 */
export class AuthError extends Error {
  readonly status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "AuthError";
    this.status = status;
  }
}

export async function requireAdmin(
  cookieStore: CookieStoreAdapter
): Promise<AuthResult> {
  const auth = await getAuthenticatedProfile(cookieStore);
  if (!auth) {
    throw new AuthError("Authentication required", 401);
  }
  if (auth.profile.role !== "admin") {
    throw new AuthError("Administrator privileges required", 403);
  }
  return auth;
}
