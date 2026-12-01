const configuredUrl = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.BACKEND_URL ||
  ""
).trim();

export const backendUrl = configuredUrl.replace(/\/$/, "");
