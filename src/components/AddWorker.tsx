/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import API from "../components/config";

export default function AddWorker() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    mobile: "",
    address: "",
    email: "",
    destination: "",
    appid: 0,
    profileimg: null as File | null,
  });

  const handleChange = (e: any) => {
    const { name, value, files } = e.target;

    if (name === "profileimg") {
      setForm(prev => ({
        ...prev,
        profileimg: files[0],
      }));
      return;
    }

    if (name === "destination") {
      setForm(prev => ({
        ...prev,
        destination: value,
        appid: value === "carpenter" ? 1 : 2,
      }));
      return;
    }

    setForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const submit = async (e: any) => {
    e.preventDefault();

    const multipart = new FormData();

    const employeeJson = {
      firstname: form.firstname,
      lastname: form.lastname,
      mobile: form.mobile,
      address: form.address,
      email: form.email,
      destination: form.destination,
      appid: form.appid,
    };

    multipart.append(
      "employee",
      new Blob([JSON.stringify(employeeJson)], { type: "application/json" })
    );

    if (form.profileimg) {
      multipart.append("profileimg", form.profileimg); // MUST MATCH BACKEND FIELD NAME
    }

    const res = await fetch(API.EMP.ADD, {
      method: "POST",
      body: multipart,
    });

    if (res.ok) {
      alert("Worker added successfully!");
    } else {
      alert("Failed to add worker!");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4">Add Worker</h2>

      <form onSubmit={submit} className="space-y-4">

        <input name="firstname" value={form.firstname} onChange={handleChange}
          placeholder="First Name" className="input border p-2 w-full" required />

        <input name="lastname" value={form.lastname} onChange={handleChange}
          placeholder="Last Name" className="input border p-2 w-full" required />

        <input name="mobile" value={form.mobile} onChange={handleChange}
          placeholder="Mobile Number" className="input border p-2 w-full" required />

        <input name="email" value={form.email} onChange={handleChange}
          placeholder="Email" className="input border p-2 w-full" required />

        <textarea name="address" value={form.address} onChange={handleChange}
          placeholder="Address" className="input border p-2 w-full" required />

        <select name="destination" value={form.destination} onChange={handleChange}
          className="input border p-2 w-full" required>
          <option value="">Select Destination</option>
          <option value="carpenter">Carpenter</option>
          <option value="painter">Painter</option>
        </select>

        <input type="file" name="profileimg" accept="image/*"
          className="input border p-2 w-full" onChange={handleChange} required />

        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg">
          Add Worker
        </button>

      </form>
    </div>
  );
}
