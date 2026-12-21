import React from "react";
import { NavLink } from "react-router-dom";
import {
  Squares2X2Icon,
  CubeIcon,
  MapPinIcon,
  ShoppingBagIcon,
  ArrowsRightLeftIcon,
  UserGroupIcon,
  ArrowLeftOnRectangleIcon,
} from "@heroicons/react/24/outline";

const navigation = [
  { name: "Dashboard", to: "/", icon: Squares2X2Icon },
  { name: "Products", to: "/products", icon: CubeIcon },
  { name: "Locations", to: "/locations", icon: MapPinIcon },
  { name: "Sales", to: "/sales", icon: ShoppingBagIcon },
  { name: "Stock Transfers", to: "/stock-transfers", icon: ArrowsRightLeftIcon },
  { name: "Staff", to: "/staff", icon: UserGroupIcon },
];

function SideMenu() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <aside className="flex h-screen w-full flex-col border-r border-stone-200 bg-white">
      <div className="flex h-20 items-center px-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blossom-100 text-xl font-bold text-blossom-700">
          BB
        </div>
        <div className="ml-3">
          <p className="font-semibold text-stone-900">Beauty Blossom</p>
          <p className="text-xs text-stone-500">Wholesale inventory</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Main navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-blossom-100 text-blossom-800"
                    : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                }`
              }
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-stone-100 p-4">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-sm font-semibold text-sage-700">
            {user?.firstName?.[0] || "B"}
            {user?.lastName?.[0] || "B"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-stone-900">
              {user ? `${user.firstName || "Beauty"} ${user.lastName || "Blossom"}` : "Beauty Blossom"}
            </p>
            <p className="truncate text-xs text-stone-500">
              {user?.email || "demo@beautyblossom.co"}
            </p>
          </div>
          <ArrowLeftOnRectangleIcon className="h-5 w-5 text-stone-400" aria-hidden="true" />
        </div>
      </div>
    </aside>
  );
}

export default SideMenu;
