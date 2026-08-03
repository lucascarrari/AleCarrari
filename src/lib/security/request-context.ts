import { headers } from "next/headers";

export async function getRequestContext() {
  const headerStore = await headers();
  const forwardedFor = headerStore.get("x-forwarded-for");
  const ipAddress = forwardedFor?.split(",")[0]?.trim() ?? headerStore.get("x-real-ip") ?? null;
  const userAgent = headerStore.get("user-agent");

  return {
    ipAddress,
    userAgent
  };
}
