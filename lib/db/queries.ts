import { DEMO_BUSINESSES, DEMO_SERVICES, DEMO_STAFF } from "@/lib/db/demo-data";

export async function getFeaturedBusinesses() {
  return DEMO_BUSINESSES;
}

export async function searchBusinesses(filters: { city?: string; district?: string; category?: string }) {
  return DEMO_BUSINESSES.filter((item) => {
    if (filters.city && item.city !== filters.city) return false;
    if (filters.district && item.district !== filters.district) return false;
    if (filters.category && item.category !== filters.category) return false;
    return true;
  });
}

export async function getBusinessBySlug(slug: string) {
  return DEMO_BUSINESSES.find((item) => item.slug === slug) ?? null;
}

export async function getBusinessServices(businessId: string) {
  return DEMO_SERVICES.filter((item) => item.business_id === businessId && item.is_active);
}

export async function getBusinessStaff(businessId: string) {
  return DEMO_STAFF.filter((item) => item.business_id === businessId && item.is_active);
}
