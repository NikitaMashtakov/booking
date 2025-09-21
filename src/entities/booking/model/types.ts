export type Booking = {
  _id: string;
  propertyId: string;
  guestId?: string | null;
  createdBy: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalPrice: number;
  paymentId?: string | null;
  createdAt: string;
  updatedAt: string;
  review?: string | null;
};
