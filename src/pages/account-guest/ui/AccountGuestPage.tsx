import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "app/store";
import { fetchGuestBookingsThunk } from "entities/booking/model/bookingsSlice";

export function AccountGuestPage() {
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector((s: RootState) => s.user.currentUser);
  const bookings = useSelector((s: RootState) => s.bookings.byUser);

  useEffect(() => {
    currentUser && dispatch(fetchGuestBookingsThunk({ id: currentUser.id }));
  }, []);

  return (
    <main className="container" style={{ padding: "24px 0" }}>
      <h2>My trips</h2>
      <div className="grid" style={{ gridTemplateColumns: "repeat(2,1fr)" }}>
        {bookings.map((booking) => (
          <div key={booking._id} className="card" style={{ padding: 12 }}>
            <div>
              <strong>Status:</strong> {booking.status}
            </div>
            <div>
              <strong>Dates:</strong>
              {` ${new Date(booking.checkIn).toDateString()} →
              ${new Date(booking.checkOut).toDateString()}`}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
