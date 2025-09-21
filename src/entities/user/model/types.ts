export type User = {
  id: string;
  login: string;
  email: string;
  emailIsVerified: boolean;
  name: { firstName: string; lastName?: string };
  profilePhoto?: string | null;
  role: Role[];
  bookings: string[];
  properties: string[];
  preferredCurrency: string;
  createdAt: string;
  updatedAt: string;
};

export type Role = "guest" | "host" | "admin";
