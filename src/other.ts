// Every "Other" choice asks what it was, so the log says more than "Other".
// Returns e.g. "Other: grout", or null if they cancel.
export function askOther(what: string): string | null {
  const t = window.prompt(`Other ${what} — type it in:`)?.trim()
  return t ? `Other: ${t}` : null
}

export const isOther = (v: string | null | undefined) => !!v && v.startsWith('Other')
