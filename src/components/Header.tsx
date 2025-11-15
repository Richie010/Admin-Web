import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const [workerDropdownOpen, setWorkerDropdownOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">

        {/* LOGO */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            className="h-8"
            alt="logo"
          />
          <span className="text-indigo-600 text-lg font-semibold">TechBuild</span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center space-x-10">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium ${
                isActive ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `text-sm font-medium ${
                isActive ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
              }`
            }
          >
            Web-Vr
          </NavLink>

          {/* PRODUCTS DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setProductDropdownOpen(true)}
            onMouseLeave={() => setProductDropdownOpen(false)}
          >
            <button className="flex items-center text-sm text-gray-700 hover:text-indigo-600">
              Products <ChevronDownIcon className="h-4 w-4 ml-1" />
            </button>

            {productDropdownOpen && (
              <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg border rounded-md py-2">
                <Link
                  to="/hardware"
                  className="block px-4 py-2 text-sm hover:bg-indigo-50 hover:text-indigo-600"
                >
                  Hardware
                </Link>
                <Link
                  to="/paints"
                  className="block px-4 py-2 text-sm hover:bg-indigo-50 hover:text-indigo-600"
                >
                  Paints
                </Link>
              </div>
            )}
          </div>

          {/* WORKERS DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setWorkerDropdownOpen(true)}
            onMouseLeave={() => setWorkerDropdownOpen(false)}
          >
            <button className="flex items-center text-sm text-gray-700 hover:text-indigo-600">
              Workers <ChevronDownIcon className="h-4 w-4 ml-1" />
            </button>

            {workerDropdownOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg border rounded-md py-2">
                <Link
                  to="/employees"
                  className="block px-4 py-2 text-sm hover:bg-indigo-50 hover:text-indigo-600"
                >
                  ➕ Add Worker
                </Link>

                <Link
                  to="/employees/list"
                  className="block px-4 py-2 text-sm hover:bg-indigo-50 hover:text-indigo-600"
                >
                  👷 View Workers
                </Link>
              </div>
            )}
          </div>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `text-sm font-medium ${
                isActive ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
              }`
            }
          >
            Contact Us
          </NavLink>
        </div>

        {/* MOBILE HAMBURGER */}
        <button
          className="lg:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <XMarkIcon className="h-6" /> : <Bars3Icon className="h-6" />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg border-t animate-slide-down">
          <div className="px-6 py-4 space-y-4">

            <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className="block">
              Home
            </NavLink>

            <NavLink to="/about" onClick={() => setMobileMenuOpen(false)} className="block">
              Web-Vr
            </NavLink>

            {/* MOBILE - PRODUCTS */}
            <details className="group">
              <summary className="cursor-pointer flex justify-between py-2">
                Products
                <ChevronDownIcon className="h-4 w-4" />
              </summary>

              <div className="ml-4 mt-2 space-y-2">
                <Link
                  to="/hardware"
                  className="block w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Hardware
                </Link>

                <Link
                  to="/paints"
                  className="block w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Paints
                </Link>
              </div>
            </details>

            {/* MOBILE - WORKERS */}
            <details className="group">
              <summary className="cursor-pointer flex justify-between py-2">
                Workers
                <ChevronDownIcon className="h-4 w-4" />
              </summary>

              <div className="ml-4 mt-2 space-y-2">
                <Link
                  to="/employees"
                  className="block w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Add Worker
                </Link>

                <Link
                  to="/employees/list"
                  className="block w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  View Workers
                </Link>
              </div>
            </details>

            <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)} className="block">
              Contact Us
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
