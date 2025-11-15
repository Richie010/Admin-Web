/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import API from "../components/config";

export default function WorkerList() {
  const [workers, setWorkers] = useState<any[]>([]);
  const [filter, setFilter] = useState("1");

  const [loading, setLoading] = useState(true);        // list loading
  const [btnLoading, setBtnLoading] = useState(false); // update + delete loading

  const [showModal, setShowModal] = useState(false);
  const [editWorker, setEditWorker] = useState<any>(null);
  const [newImage, setNewImage] = useState<File | null>(null);
  const [previewImg, setPreviewImg] = useState<string | null>(null);

  /* FETCH WORKERS */
  useEffect(() => {
    fetchWorkers();
  }, [filter]);

  async function fetchWorkers() {
    setLoading(true);
    const res = await fetch(API.EMP.BYAPPID, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ appid: Number(filter) }),
    });

    const data = await res.json();
    setWorkers(data);
    setLoading(false);
  }

  /* DELETE WORKER */
  const deleteWorker = async (id: number) => {
    if (!confirm("Delete worker?")) return;

    setBtnLoading(true);

    await fetch(API.EMP.DELETE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ empid: id }),
    });

    await fetchWorkers();
    setBtnLoading(false);
  };

  /* OPEN EDIT MODAL */
  const openUpdateModal = (worker: any) => {
    setEditWorker(worker);
    setNewImage(null);
    setPreviewImg(`data:image/jpeg;base64,${worker.profileimg}`);
    setShowModal(true);
  };

  /* SAVE UPDATE */
  const saveUpdate = async () => {
    setBtnLoading(true);

    const form = new FormData();
    form.append(
      "employee",
      new Blob([JSON.stringify(editWorker)], { type: "application/json" })
    );

    if (newImage) form.append("profileimg", newImage);

    const res = await fetch(API.EMP.UPDATE, {
      method: "POST",
      body: form,
    });

    if (res.ok) {
      setShowModal(false);
      await fetchWorkers();
    }

    setBtnLoading(false);
  };

  return (
    <div className="w-full px-4 pb-10 relative">

      {/* 🌟 GLOBAL BLUR OVERLAY */}
      {(loading || btnLoading) && (
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full"></div>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-3">
        <h1 className="text-2xl font-bold">Workers List</h1>

        <select
          disabled={loading || btnLoading}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 border rounded-md"
        >
          <option value="1">Carpenters</option>
          <option value="2">Painters</option>
        </select>
      </div>

      {/* LOADING SKELETON */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3].map((x) => (
            <div key={x} className="animate-pulse bg-white p-6 rounded-xl shadow flex gap-4">
              <div className="h-20 w-20 bg-gray-300 rounded-full"></div>

              <div className="flex-1 space-y-3">
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                <div className="h-4 bg-gray-300 rounded w-2/3"></div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* WORKERS GRID */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {workers.map((w: any) => (
            <div
              key={w.empid}
              className="bg-white shadow-xl p-6 rounded-2xl max-w-xs w-full flex flex-col items-center transition-transform duration-200 hover:scale-[1.02]"
            >
              <img
                src={`data:image/jpeg;base64,${w.profileimg}`}
                className="h-24 w-24 rounded-full object-cover border shadow mb-4"
              />

              <h3 className="text-lg font-semibold">
                {w.firstname} {w.lastname}
              </h3>

              <p className="text-gray-600 text-sm">{w.mobile}</p>
              <p className="capitalize text-sm font-medium text-gray-700">
                {w.destination}
              </p>

              <div className="flex gap-4 mt-4">
                <button
                  disabled={btnLoading}
                  onClick={() => openUpdateModal(w)}
                  className={`px-4 py-1 rounded-lg text-sm text-white ${btnLoading ? "bg-indigo-300 cursor-not-allowed" : "bg-indigo-600"}`}
                >
                  {btnLoading ? "..." : "Update"}
                </button>

                <button
                  disabled={btnLoading}
                  onClick={() => deleteWorker(w.empid)}
                  className={`px-4 py-1 rounded-lg text-sm text-white ${btnLoading ? "bg-red-300 cursor-not-allowed" : "bg-red-600"}`}
                >
                  {btnLoading ? "..." : "Delete"}
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* UPDATE MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center p-4 z-[100]">
          <div className="bg-white p-6 rounded-xl w-full max-w-md relative">

            {/* MODAL LOADER */}
            {btnLoading && (
              <div className="absolute inset-0 bg-white/70 flex justify-center items-center rounded-xl">
                <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full"></div>
              </div>
            )}

            <h2 className="text-xl font-bold mb-4 text-center">Update Worker</h2>

            <div className="flex flex-col items-center gap-3">
              <img
                src={previewImg || ""}
                className="h-24 w-24 rounded-full border object-cover"
              />

              <input
                type="text"
                value={editWorker.firstname}
                onChange={(e) => setEditWorker({ ...editWorker, firstname: e.target.value })}
                className="border p-2 rounded w-full"
              />

              <input
                type="text"
                value={editWorker.lastname}
                onChange={(e) => setEditWorker({ ...editWorker, lastname: e.target.value })}
                className="border p-2 rounded w-full"
              />

              <input
                type="text"
                value={editWorker.mobile}
                onChange={(e) => setEditWorker({ ...editWorker, mobile: e.target.value })}
                className="border p-2 rounded w-full"
              />

              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0] || null;
                  setNewImage(f);
                  if (f) setPreviewImg(URL.createObjectURL(f));
                }}
                className="border p-2 rounded w-full"
              />
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button
                disabled={btnLoading}
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded"
              >
                Cancel
              </button>

              <button
                disabled={btnLoading}
                onClick={saveUpdate}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                {btnLoading ? "Saving..." : "Save"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
