import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="flex flex-col min-h-screen text-white">
      <header className="bg-[#010322] shadow-md py-2">
        <div className="container mx-auto px-4 text-center">
          <Header />
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 py-1 bg-[#01052e]">
        <Outlet />
      </main>
      <footer className="bg-[#010322] text-white shadow-inner py-3">
        <div className="container mx-auto px-4 text-center text-gray-600 text-sm text-white">
          <Footer />
        </div>
      </footer>
    </div>
  );
}

export default Layout;
