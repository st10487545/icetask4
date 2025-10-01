export type Car = {
  id: string; // Use string for UUID
  make: string;
  model: string;
  pricePerDay: number;
  imageUrl: string;
};

export type User = { role: "admin" | "customer"; name: string };
export type Screen = "login" | "admin" | "customer" | "confirmation";
export type Booking = { car: Car; days: number; total: number };