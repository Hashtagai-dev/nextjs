// Reference: one result shape for every Server Action, so forms (with useActionState) always know what to
// render. Input arrives as FormData from the browser and is untrusted: it is parsed with a zod schema on
// the server, and validation problems come back as per-field messages instead of exceptions.
import { z } from 'zod';

export type ActionResult<T> =
  | { status: 'idle' }
  | { status: 'success'; data: T; message?: string }
  | { status: 'error'; message: string; fieldErrors: Record<string, string[]>; values: Record<string, string> };

export const idle: ActionResult<never> = { status: 'idle' };

/** FormData → plain object. Repeated keys become arrays (checkbox groups); files are left out. */
export function formToObject(form: FormData): Record<string, string | string[]> {
  const result: Record<string, string | string[]> = {};
  for (const key of new Set(form.keys())) {
    const values = form.getAll(key).filter((v): v is string => typeof v === 'string');
    if (values.length) result[key] = values.length === 1 ? values[0] : values;
  }
  return result;
}

/** Echo back what the user typed (never passwords) so the form can be re-rendered without losing input. */
function echo(raw: Record<string, string | string[]>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(raw)
      .filter(([key]) => !/password|secret|token/i.test(key))
      .map(([key, value]) => [key, Array.isArray(value) ? value.join(',') : value]),
  );
}

export function parseForm<S extends z.ZodType>(schema: S, form: FormData):
  { ok: true; data: z.infer<S> } | { ok: false; result: ActionResult<never> } {
  const raw = formToObject(form);
  const parsed = schema.safeParse(raw);
  if (parsed.success) return { ok: true, data: parsed.data };
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path.join('.') || '_form';
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return { ok: false, result: { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors, values: echo(raw) } };
}

// Example schema: checkbox → boolean, numbers from strings, trimmed text.
export const projectSchema = z.object({
  name: z.string().trim().min(2, 'Use at least 2 characters').max(80, 'Use at most 80 characters'),
  budget: z.coerce.number({ message: 'Enter a number' }).int('Use whole euros').min(0, 'Cannot be negative'),
  public: z.literal('on').optional().transform((v) => v === 'on'),
  tags: z.union([z.string(), z.array(z.string())]).optional().transform((v) => (v === undefined ? [] : [v].flat())),
});
