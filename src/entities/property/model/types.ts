export type Review = {
  _id: string;
  bookingId: string;
  text: string;
  rating: number;
  images?: string;
  reply?: string | null;
  createdAt: string;
  updatedAt: string;
  guest?: { name: { firstName: string; lastName?: string }; profilePhoto?: string | null } | null;
  bookingMonth?: string | null;
};

export type Property = {
  _id: string;
  title: string;
  description: string;
  geo: { address?: string; city: string; country: string };
  price: number;
  images: string[];
  amenities: string[];
  host: string;
  guestsCount: number;
  createdAt: string;
  updatedAt: string;
  reviews?: string[] | Review[];
  reviewsCount?: number;
  reviewsAvgRating?: number | null;
  liked?: boolean;
  bookedDates?: string[];
};
