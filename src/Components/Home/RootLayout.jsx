import React from "react";
import ScrollToTop from "../ScrollToTop";
import { Outlet } from "react-router-dom";
import Navbar from "../NavBar/Navbar";

export default function RootLayout() {
  return (
    <>
      <Navbar className="sticky-navbar" />
      <ScrollToTop />
      <Outlet />
    </>
  );
}
