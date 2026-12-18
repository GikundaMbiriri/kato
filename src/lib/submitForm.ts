export function collectFormFields(form: HTMLFormElement): Record<string, string> {
  const formData = new FormData(form);
  const grouped = new Map<string, string[]>();

  for (const [key, rawValue] of formData.entries()) {
    const value = typeof rawValue === "string" ? rawValue.trim() : rawValue.name;
    if (!value) continue;
    const existing = grouped.get(key) ?? [];
    existing.push(value);
    grouped.set(key, existing);
  }

  const fields: Record<string, string> = {};
  for (const [key, values] of grouped.entries()) {
    fields[key] = values.join(", ");
  }
  return fields;
}

export async function submitDirectoryForm(
  form: HTMLFormElement,
  formType: string,
  subject: string,
): Promise<{ ok: boolean; error?: string }> {
  const fields = collectFormFields(form);

  const response = await fetch("/api/submit-form", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ formType, subject, fields }),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    return {
      ok: false,
      error: data?.error || "Unable to send submission. Please try again.",
    };
  }

  return { ok: true };
}
