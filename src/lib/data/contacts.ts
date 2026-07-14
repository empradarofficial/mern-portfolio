import { getSupabaseAdmin } from "@/lib/supabase/admin";
import type { ContactFormValues } from "@/lib/validations/contact";

export type CreateContactResult =
  | { ok: true; id: string }
  | { ok: false; message: string };

/**
 * Persist a validated contact form submission to the `contact` table.
 * Returns only the new row id to minimize payload size.
 */
export async function createContact(
  data: ContactFormValues,
): Promise<CreateContactResult> {
  const supabase = getSupabaseAdmin();

  const { data: row, error } = await supabase
    .from("contact")
    .insert({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      company: data.company?.trim() || null,
      subject: data.subject.trim(),
      message: data.message.trim(),
    })
    .select("id")
    .single();

  if (error) {
    console.error("[contact] supabase insert failed:", error.message);
    return {
      ok: false,
      message: "Unable to save your message. Please try again.",
    };
  }

  return { ok: true, id: row.id };
}
