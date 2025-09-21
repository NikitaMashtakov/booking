// src/shared/api/geo/searchCities.ts
export type GeoDbCity = {
  id: number;
  city: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  region: string;
  regionCode: string;
};

export type GeoDbResponse = {
  data: GeoDbCity[];
};

export type CityOption = {
  label: string; // e.g. "Weligama, Sri Lanka"
  value: {
    city: string;
    country: string;
    lat: number;
    lon: number;
  };
};

export async function searchCities(query: string): Promise<CityOption[]> {
  if (!query.trim()) return [];
  const response = await fetch(
    `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?namePrefix=${encodeURIComponent(
      query
    )}&limit=8`,
    {
      headers: {
        "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY as string,
        "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
      },
    }
  );
  if (!response.ok) throw new Error("Failed to fetch cities");
  const data: GeoDbResponse = await response.json();
  return data.data.map((city) => ({
    label: `${city.city}, ${city.country}`,
    value: {
      city: city.city,
      country: city.country,
      lat: city.latitude,
      lon: city.longitude,
    },
  }));
}
