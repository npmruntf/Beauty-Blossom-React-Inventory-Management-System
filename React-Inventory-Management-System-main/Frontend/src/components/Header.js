import { Fragment, useContext } from "react";
import { Disclosure, Menu, Transition } from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { Link, NavLink } from "react-router-dom";
import AuthContext from "../AuthContext";

const navigation = [
  ["Dashboard", "/"],
  ["Products", "/products"],
  ["Locations", "/locations"],
  ["Sales", "/sales"],
  ["Stock Transfers", "/stock-transfers"],
  ["Staff", "/staff"],
];

export default function Header() {
  const authContext = useContext(AuthContext);
  const localStorageData = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <Disclosure
      as="header"
      className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur"
    >
      {({ open }) => (
        <>
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 lg:hidden">
              <Disclosure.Button className="rounded-lg p-2 text-stone-600 hover:bg-stone-100">
                {open ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </Disclosure.Button>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blossom-100 text-sm font-bold text-blossom-700">
                BB
              </div>
              <span className="font-semibold text-stone-900 sm:hidden">
                Beauty Blossom
              </span>
            </div>

            <div className="hidden lg:block">
              <p className="text-sm font-medium text-stone-500">
                Beauty Blossom
              </p>
              <p className="text-xs text-stone-400">
                Prototype sample workspace
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden rounded-full bg-sage-50 px-3 py-1.5 text-xs font-medium text-sage-700 sm:block">
                Sample data
              </div>
              <button
                className="rounded-full p-2 text-stone-500 hover:bg-stone-100"
                type="button"
              >
                <BellIcon className="h-5 w-5" />
              </button>
              <Menu as="div" className="relative">
                <Menu.Button className="flex h-9 w-9 items-center justify-center rounded-full bg-blossom-100 text-sm font-semibold text-blossom-700">
                  {localStorageData?.firstName?.[0] || "B"}
                  {localStorageData?.lastName?.[0] || "B"}
                </Menu.Button>
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-95 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-95 scale-95"
                >
                  <Menu.Items className="absolute right-0 mt-2 w-48 rounded-xl border border-stone-200 bg-white p-1 shadow-soft">
                    <Menu.Item>
                      {({ active }) => (
                        <Link
                          to="/login"
                          onClick={() => authContext.signout()}
                          className={`${
                            active ? "bg-stone-50" : ""
                          } block rounded-lg px-3 py-2 text-sm text-stone-700`}
                        >
                          Sign out
                        </Link>
                      )}
                    </Menu.Item>
                  </Menu.Items>
                </Transition>
              </Menu>
            </div>
          </div>

          <Disclosure.Panel className="border-t border-stone-100 px-3 pb-3 lg:hidden">
            <nav className="mt-2 space-y-1">
              {navigation.map(([name, to]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? "bg-blossom-100 text-blossom-800"
                        : "text-stone-600 hover:bg-stone-50"
                    }`
                  }
                >
                  {name}
                </NavLink>
              ))}
            </nav>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
