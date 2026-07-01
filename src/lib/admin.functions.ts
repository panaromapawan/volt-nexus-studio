import { createServerFn } from "@tanstack/react-start";

const ADMIN_EMAIL = "hr@mahaveerpower.com";
const ADMIN_PASSWORD = "Mpsadmin#jodh#123";

/**
 * Idempotently ensures the initial administrator account exists in Supabase Auth
 * and is assigned the "admin" role in `user_roles`. Safe to call repeatedly.
 */
export const bootstrapAdmin = createServerFn({ method: "POST" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  // Look up existing user by email via listUsers (paged)
  let existingUserId: string | undefined;
  let page = 1;
  // Search first 5 pages of 100 users (sufficient for a fresh project)
  while (page <= 5 && !existingUserId) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 100 });
    if (error) throw error;
    existingUserId = data.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL)?.id;
    if (data.users.length < 100) break;
    page += 1;
  }

  if (!existingUserId) {
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
      user_metadata: { full_name: "Mahaveer Power Solutions Admin" },
    });
    if (error) throw error;
    existingUserId = data.user?.id;
  }

  if (!existingUserId) throw new Error("Failed to resolve admin user id");

  // Ensure admin role
  const { error: roleErr } = await supabaseAdmin
    .from("user_roles")
    .upsert({ user_id: existingUserId, role: "admin" }, { onConflict: "user_id,role" });
  if (roleErr) throw roleErr;

  // Ensure profile row
  await supabaseAdmin
    .from("profiles")
    .upsert({ id: existingUserId, email: ADMIN_EMAIL, full_name: "Administrator" }, { onConflict: "id" });

  return { ok: true, userId: existingUserId };
});
