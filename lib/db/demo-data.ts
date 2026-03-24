import { Business, Service, Staff } from "@/types/database";

export const DEMO_BUSINESSES: Business[] = [
  {
    id: "b1",
    name: "İstanbul Premium Barber",
    slug: "istanbul-premium-barber",
    category: "Berber",
    city: "İstanbul",
    district: "Beşiktaş",
    address: "Nispetiye Cd. No:12",
    description: "Klasik ve modern erkek bakım hizmetleri.",
    phone: "+90 212 111 11 11",
    rating: 4.8
  },
  {
    id: "b2",
    name: "Ankara Glow Beauty",
    slug: "ankara-glow-beauty",
    category: "Güzellik Salonu",
    city: "Ankara",
    district: "Çankaya",
    address: "Tunalı Hilmi Cd. No:40",
    description: "Cilt bakımı, manikür ve profesyonel makyaj.",
    phone: "+90 312 222 22 22",
    rating: 4.7
  }
];

export const DEMO_SERVICES: Service[] = [
  { id: "s1", business_id: "b1", name: "Saç Kesimi", duration_min: 45, price: 450, currency: "TRY", is_active: true },
  { id: "s2", business_id: "b1", name: "Sakal Tasarımı", duration_min: 30, price: 300, currency: "TRY", is_active: true },
  { id: "s3", business_id: "b2", name: "Cilt Bakımı", duration_min: 60, price: 900, currency: "TRY", is_active: true }
];

export const DEMO_STAFF: Staff[] = [
  { id: "st1", business_id: "b1", branch_id: "br1", full_name: "Ahmet Yılmaz", title: "Usta Berber", is_active: true },
  { id: "st2", business_id: "b1", branch_id: "br1", full_name: "Mehmet Kaya", title: "Berber", is_active: true },
  { id: "st3", business_id: "b2", branch_id: "br2", full_name: "Ece Demir", title: "Uzman Estetisyen", is_active: true }
];
