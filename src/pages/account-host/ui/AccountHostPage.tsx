import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from 'app/store';
import { fetchHostBookingsThunk, changeBookingStatusThunk } from 'entities/booking/model/bookingsSlice';
import { api } from 'shared/api/client';

export function AccountHostPage(){
  const dispatch = useDispatch();
  const bookings = useSelector((s:RootState)=>s.bookings.byHost);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(100);
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');

  useEffect(()=>{ dispatch(fetchHostBookingsThunk() as any); }, [dispatch]);

  async function createProperty(e: React.FormEvent){
    e.preventDefault();
    await api.post('/properties', { title, price, geo:{ city, country }, description:'', images:[], amenities:[], guestsCount:2 });
    alert('Property created');
  }

  return (
    <main className="container" style={{padding:'24px 0'}}>
      <h2>Host dashboard</h2>

      <section className="card" style={{padding:12, marginBottom:24}}>
        <h3>Create accommodation</h3>
        <form onSubmit={createProperty} style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12}}>
          <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
          <input className="input" placeholder="Price" type="number" value={price} onChange={e=>setPrice(parseInt(e.target.value||'0'))} />
          <input className="input" placeholder="City" value={city} onChange={e=>setCity(e.target.value)} />
          <input className="input" placeholder="Country" value={country} onChange={e=>setCountry(e.target.value)} />
          <button className="btn btnPrimary" type="submit">Create</button>
        </form>
      </section>

      <section>
        <h3>All reservations</h3>
        <div className="grid" style={{gridTemplateColumns:'repeat(2,1fr)'}}>
          {bookings.map(b=>(
            <div key={b._id} className="card" style={{padding:12}}>
              <div><strong>Status:</strong> {b.status}</div>
              <div><strong>Dates:</strong> {new Date(b.checkIn).toDateString()} → {new Date(b.checkOut).toDateString()}</div>
              <div style={{display:'flex', gap:8, marginTop:8}}>
                <button className="btn" onClick={()=>dispatch(changeBookingStatusThunk({ id:b._id, status:'confirmed' }) as any)}>Confirm</button>
                <button className="btn" onClick={()=>dispatch(changeBookingStatusThunk({ id:b._id, status:'cancelled' }) as any)}>Cancel</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
