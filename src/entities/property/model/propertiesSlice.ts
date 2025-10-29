import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api } from 'shared/api/client';
import { Property } from './types';

export type SearchParams = {
  city?: string;
  country?: string;
  startDate?: string;
  endDate?: string;
  guests?: number;
  page?: number;
  limit?: number;
  minRating?: number;
  amenities?: string[];
};

type PropertiesState = {
  items: Property[];
  total: number;
  page: number;
  limit: number;
  status: 'idle' | 'loading' | 'error';
  error?: string;
  lastSearch?: SearchParams;
};
const initialState: PropertiesState = {
  items: [],
  total: 0,
  page: 1,
  limit: 10,
  status: 'idle',
};

export const searchPropertiesThunk = createAsyncThunk<
  { results: Property[]; total: number; page: number; limit: number },
  SearchParams
>('properties/search', async (params) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) value.forEach((item) => query.append(key, String(item)));
    else query.set(key, String(value));
  });
  const response = await api.get(`/properties?${query.toString()}`);

  return {
    results: response.data.results,
    total: Number(response.data.total),
    page: Number(response.data.page),
    limit: Number(response.data.limit),
  };
});

export const fetchPropertyThunk = createAsyncThunk<Property, { id: string }>(
  'properties/fetch',
  async ({ id }) => {
    const response = await api.get(`/properties/${id}`);
    return response.data;
  },
);

export const toggleLikeThunk = createAsyncThunk<Property, { id: string }>(
  'properties/toggleLike',
  async ({ id }) => api.post(`/properties/${id}/like`, {}),
);

const slice = createSlice({
  name: 'properties',
  initialState,
  reducers: {
    setLastSearch(state, action: PayloadAction<SearchParams>) {
      state.lastSearch = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(searchPropertiesThunk.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(searchPropertiesThunk.fulfilled, (state, action) => {
        state.status = 'idle';
        state.items = action.payload.results;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(searchPropertiesThunk.rejected, (state, action) => {
        state.status = 'error';
        state.error = String(action.error.message || 'Search failed');
      })
      .addCase(toggleLikeThunk.fulfilled, (state, action) => {
        const i = state.items.findIndex(
          (property) => property._id === action.payload._id,
        );
        if (i >= 0) state.items[i] = action.payload;
      });
  },
});

export const { setLastSearch } = slice.actions;
export default slice.reducer;
