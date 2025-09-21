import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router";
import { api } from "shared/api/client";
import { Property } from "entities/property/model/types";
import { GalleryModal } from "widgets/gallery/ui/GalleryModal";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "app/store";
import { openGallery } from "shared/model/uiSlice";
import { fetchPropertyThunk } from "entities/property/model/propertiesSlice";

export function ListingPage() {
  const { id } = useParams();
  const property = useSelector((state: RootState) =>
    state.properties.items.find((property) => property._id === id)
  );
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    id && dispatch(fetchPropertyThunk({ id: id }));
  }, [id]);

  if (!property) {
    Navigate({ to: "/error" });
    return null;
  }

  return (
    <main className="container" style={{ padding: "24px 0" }}>
      <h1>{property.title}</h1>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
        <div className="card" style={{ padding: 12 }}>
          <img
            src={property.images?.[0]}
            alt=""
            style={{
              width: "100%",
              height: 360,
              objectFit: "cover",
              borderRadius: 12,
              cursor: "pointer",
            }}
            onClick={() => dispatch(openGallery(property.images))}
          />
          <p style={{ marginTop: 12 }}>{property.description}</p>
          <div>
            <strong>Amenities:</strong> {property.amenities?.join(", ")}
          </div>
        </div>
        <div className="card" style={{ padding: 12 }}>
          <h3>Book now</h3>
          <p>Price per night: ₽{property.price}</p>
          <a className="btn btnPrimary" href={`/booking/${property._id}`}>
            Go to booking
          </a>
        </div>
      </div>
      <GalleryModal />
    </main>
  );
}
