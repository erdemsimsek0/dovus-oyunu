import { AppRole } from "@/types/database";

export function requireRole(userRole: AppRole | null, allowed: AppRole[]) {
  if (!userRole || !allowed.includes(userRole)) {
    throw new Error("Bu sayfaya erişim yetkiniz yok.");
  }
}

export function isBusinessScoped(role: AppRole) {
  return role === "business_owner" || role === "business_staff";
}
