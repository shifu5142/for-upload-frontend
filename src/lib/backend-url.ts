const configuredUrl = (process.env.BACKEND_URL || "").trim();

export const backendUrl = configuredUrl.replace(/\/$/, "");
