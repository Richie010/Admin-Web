/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from "react";
import API from "../components/config";

export default function BookedWorkers() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookedWorkers();
  }, []);

  const fetchBookedWorkers = async () => {
    try {
      const res = await fetch(API.EMP.BOOKED); // http://localhost:9001/employees/booked
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.error("Error fetching booked workers:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-indigo-600">
        📞 Booked Workers
      </h1>

      {bookings.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">No bookings found</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

          {bookings.map((b, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition border"
            >
              {/* Worker Info */}
              <div className="flex items-center gap-4">
                <img
                  src={
                    b.workerprofileimg
                      ? `data:image/jpeg;base64,${b.workerprofileimg}`
                      : "https://placehold.co/80x80"
                  }
                  className="w-16 h-16 rounded-full object-cover border"
                />

                <div>
                  <h2 className="font-semibold text-lg">
                    {b.workerfirstname} {b.workerlastname}
                  </h2>
                  <p className="text-sm text-gray-500">{b.workermobile}</p>
                  <span className="text-xs px-2 py-1 bg-indigo-100 text-indigo-600 rounded">
                    {b.workerdestination}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-4 border-t pt-4">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Product:</span>{" "}
                  {b.productname}
                </p>
                <p className="text-xs text-gray-500">{b.productdesc}</p>
              </div>

              {/* Customer Info */}
              <div className="mt-4 border-t pt-4">
                <p className="text-sm">
                  <span className="font-semibold">Customer:</span>{" "}
                  {b.customername}
                </p>
                <p className="text-sm text-gray-600">📞 {b.customermobile}</p>
                <p className="text-sm text-gray-600">✉️ {b.customeremail}</p>
              </div>

              {/* Date */}
              <div className="mt-3 text-xs text-gray-500">
                Booked on:{" "}
                {b.bookingdate
                  ? new Date(b.bookingdate).toLocaleString()
                  : "N/A"}
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}
