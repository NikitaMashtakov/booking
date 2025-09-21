import { Route, Routes, Navigate, Outlet } from "react-router";
import { Header } from "widgets/header/ui/Header";
import { Footer } from "widgets/footer/ui/Footer";

export function App() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
