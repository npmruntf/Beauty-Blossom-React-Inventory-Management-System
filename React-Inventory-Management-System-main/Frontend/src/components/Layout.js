import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import SideMenu from "./SideMenu";

function Layout() {
  return (
    <div className="min-h-screen bg-stone-50 lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <div className="hidden lg:block">
        <div className="fixed left-0 top-0 h-screen w-[240px]">
          <SideMenu />
        </div>
      </div>
      <div className="min-w-0">
        <Header />
        <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
