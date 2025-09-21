import { configureStore } from '@reduxjs/toolkit';
import userReducer from 'entities/user/model/userSlice';
import propertiesReducer from 'entities/property/model/propertiesSlice';
import bookingsReducer from 'entities/booking/model/bookingsSlice';
import uiReducer from 'shared/model/uiSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    properties: propertiesReducer,
    bookings: bookingsReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
