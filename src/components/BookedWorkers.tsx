/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import API from "../components/config";

export default function BookedWorkers() {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await fetch(API.EMP.BOOKED);
    const data = await res.json();
    setWorkers(data);
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Booked Workers</h2>

      <div className="space-y-4">
        {workers.map((w: any) => (
          <div key={w.empid} className="bg-white rounded shadow p-4 flex gap-4">
            
            <img src={`data:image/jpeg;base64,${w.profileimg}`} className="w-20 h-20 object-cover rounded-full" />

            <div>
              <p className="font-semibold">{w.firstname} {w.lastname}</p>
              <p className="text-sm text-gray-600">{w.mobile}</p>
              <p className="text-sm">{w.destination}</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
