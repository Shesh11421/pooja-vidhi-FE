export type Pooja = {
  id: string;
  slug: string;
  name: string;
  nameHi: string;
  duration: string;
  basePrice: number;
  description: string;
  category: string;
  image: string;
};

export type CatalogPooja = Pooja & {
  published: boolean;
};

export type PoojaRequestStatus = "pending" | "approved" | "rejected";

export type PoojaRequestInput = {
  name: string;
  nameHi: string;
  duration: string;
  basePrice: number;
  description: string;
  category: string;
  image: string;
};

export type PoojaRequest = PoojaRequestInput & {
  id: string;
  status: PoojaRequestStatus;
  requestedByName: string;
  requestedByEmail: string;
  createdAt: string;
  reviewedAt?: string;
  adminNote?: string;
};

export type Pandit = {
  id: string;
  name: string;
  city: string;
  languages: string[];
  experienceYears: number;
  rating: number;
  reviewCount: number;
  priceFrom: number;
  specialties: string[];
  bio: string;
  image: string;
  available: boolean;
};

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type Booking = {
  id: string;
  poojaName: string;
  panditName: string;
  date: string;
  time: string;
  address: string;
  amount: number;
  status: BookingStatus;
};
