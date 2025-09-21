import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { api } from 'shared/api/client';
import { Property } from 'entities/property/model/types';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from 'app/store';
import { loginThunk } from 'entities/user/model/userSlice';

export function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const user = useSelector((s: RootState) => s.user.currentUser);
  const dispatch = useDispatch();

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    (async () => {
      const data = await api.get(`/properties/${id}`);
      setProperty(data);
    })();
  }, [id]);

  async function submitBooking(e: React.FormEvent) {
    e.preventDefault();
    await api.post('/bookings', { propertyId: id, startDate, endDate, guestsCount: guests });
    navigate('/account/guest');
  }

  return (
    <main className="container" style={{ padding: '24px 0' }}>
      <h2>Booking</h2>
      {!user && (
        <div className="card" style={{ padding: 12, marginBottom: 12 }}>
          <h3>Log in to auto-fill</h3>
          <button className="btn" onClick={() => dispatch(loginThunk({ email: 'demo@demo.com', password: 'Password123!' }) as any)}>Login as Demo</button>
        </div>
      )}

      <form className="card" style={{ padding: 12 }} onSubmit={submitBooking}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
          <label>Check-in<input className="input" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required /></label>
          <label>Check-out<input className="input" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required /></label>
          <label>Guests<input className="input" type="number" min={1} value={guests} onChange={e => setGuests(parseInt(e.target.value || '1'))} /></label>
        </div>
        <button className="btn btnPrimary" type="submit" style={{ marginTop: 12 }}>Confirm booking</button>
      </form>
    </main>
  );
}
