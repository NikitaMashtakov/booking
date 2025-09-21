import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "app/store";
import { searchPropertiesThunk } from "entities/property/model/propertiesSlice";
import { PropertyCard } from "widgets/property-card/ui/PropertyCard";
import { GalleryModal } from "widgets/gallery/ui/GalleryModal";
import { Pagination } from "widgets/Pagination/Pagination";
import { SearchBar } from "features/search-bar/ui/SearchBar";

export function SearchResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { items, total, status, page, limit } = useSelector(
    (s: RootState) => s.properties
  );

  useEffect(() => {
    const params = Object.fromEntries(
      new URLSearchParams(location.search).entries()
    );
    dispatch(
      searchPropertiesThunk({
        city: params.city,
        country: params.country,
        startDate: params.startDate,
        endDate: params.endDate,
        guests: params.guests ? Number(params.guests) : undefined,
        page: params.page ? Number(params.page) : 1,
        limit: params.limit ? Number(params.limit) : 12,
        minRating: params.minRating ? Number(params.minRating) : undefined,
      })
    );
  }, [location.search, dispatch]);

  // Calculate total pages
  const totalPages = Math.ceil(total / limit);

  // Handle page change
  const handlePageChange = (newPage: number) => {
    const currentParams = new URLSearchParams(location.search);
    currentParams.set("page", newPage.toString());
    navigate(`${location.pathname}?${currentParams.toString()}`);
  };

  return (
    <main className="container" style={{ padding: "24px 0" }}>
      <div
        style={{
          backgroundColor: "#f8f9fa",
          padding: "24px",
          borderRadius: "12px",
          marginBottom: "24px",
        }}
      >
        <SearchBar />
      </div>

      <h2>Search Results ({total})</h2>
      {status === "loading" && <p>Loading…</p>}
      <section
        className="grid"
        style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
      >
        {items.map((p) => (
          <PropertyCard key={p._id} property={p} />
        ))}
      </section>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          maxVisiblePages={5}
        />
      )}

      <GalleryModal />
    </main>
  );
}
