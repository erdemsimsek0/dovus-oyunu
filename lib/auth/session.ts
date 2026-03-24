import { cookies } from "next/headers";
import { AppRole } from "@/types/database";

export async function getSession() {
  const cookieStore = await cookies();
  const role = (cookieStore.get("role")?.value || "customer") as AppRole;
  const userId = cookieStore.get("uid")?.value || "demo-user";

  return { userId, role };
}
