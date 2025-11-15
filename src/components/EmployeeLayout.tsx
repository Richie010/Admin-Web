import { Link, Outlet } from "react-router-dom";

export default function EmployeeLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-white shadow-md p-6 space-y-6">

        <h2 className="text-xl font-bold text-indigo-600">Employee Panel</h2>

        <nav className="space-y-3">
          <Link
            to="/employees/add"
            className="block px-4 py-2 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700"
          >
            ➕ Add Worker
          </Link>

          <Link
            to="/employees/list"
            className="block px-4 py-2 rounded-md bg-gray-50 hover:bg-gray-100 text-gray-700"
          >
            👷 View Workers
          </Link>

          <Link
            to="/employees/booked"
            className="block px-4 py-2 rounded-md bg-gray-50 hover:bg-gray-100 text-gray-700"
          >
            📞 Booked Workers
          </Link>
        </nav>

      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>

    </div>
  );
}
