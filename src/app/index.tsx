import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { store } from "./store";
import { App } from "./ui/App";
import "./styles/global.css";
import { HomePage } from "pages/home/ui/HomePage";
import { SearchResultsPage } from "pages/search-results/ui/SearchResultsPage";
import { ListingPage } from "pages/listing/ui/ListingPage";
import { BookingPage } from "pages/booking/ui/BookingPage";
import { AccountGuestPage } from "pages/account-guest/ui/AccountGuestPage";
import { AccountHostPage } from "pages/account-host/ui/AccountHostPage";
import LoginPage from "pages/login-page/LoginPage";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            {/* <Route path="/register" element={<RegisterPage />} /> */}
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/listing/:id" element={<ListingPage />} />
            <Route path="/booking/:id" element={<BookingPage />} />
            <Route path="/account/" element={<AccountGuestPage />} />
            {/* <Route path="/account/" element={<AccountHostPage />} /> */}
            <Route path="*" element={<Navigate to="/" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
