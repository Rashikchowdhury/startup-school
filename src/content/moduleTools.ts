/* Module → tool mapping — ported from startup-v3.html */
/* eslint-disable */
export const MODULE_TOOLS: Record<number, string[]> = {
  1:  ["youtube", "gdocs", "notion"],
  2:  ["gsheets", "notion", "youtube"],
  3:  ["miro", "youtube", "gdocs"],
  4:  ["gforms", "zoom", "miro", "loom"],
  5:  ["notion", "youtube", "loom"],
  6:  ["gdocs", "calendly", "loom"],
  7:  ["vscode", "github", "figma", "firebase", "vercel"],
  8:  ["figma", "miro", "hotjar", "mixpanel", "notion"],
  9:  ["loom", "calendly", "slack", "notion"],
  10: ["slack", "clickup", "notion", "zoom"],
  11: ["hubspot", "mailchimp", "ga", "zapier", "calendly"],
  12: ["stripe", "quickbooks", "gsheets", "notion"],
  13: ["slack", "asana", "mixpanel", "posthog"],
  14: ["chatgpt", "claude", "zapier", "make"],
  15: ["notion", "miro", "gsheets"],
  16: ["notion", "calendly", "gforms", "loom"],
};
