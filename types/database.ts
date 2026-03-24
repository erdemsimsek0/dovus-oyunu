export type AppRole = "customer" | "business_owner" | "business_staff" | "super_admin";
export type AppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled" | "no_show";
export type AppointmentSource = "web" | "admin" | "walk_in" | "whatsapp";

export interface Business {
  id: string;
  name: string;
  slug: string;
  category: string;
  city: string;
  district: string;
  address: string;
  description: string;
  phone: string;
  rating?: number;
  cover_image_url?: string;
  logo_url?: string;
}

export interface Service {
  id: string;
  business_id: string;
  name: string;
  duration_min: number;
  price: number;
  currency: "TRY";
  is_active: boolean;
}

export interface Staff {
  id: string;
  business_id: string;
  branch_id: string;
  full_name: string;
  title?: string;
  is_active: boolean;
}

export interface Appointment {
  id: string;
  business_id: string;
  branch_id: string;
  customer_id: string;
  staff_id: string;
  service_id: string;
  start_at: string;
  end_at: string;
  status: AppointmentStatus;
}
