import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";

function Services() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [newService, setNewService] = useState({
    serviceCode: "",
    serviceName: "",
    servicePrice: ""
  });

  const [editModal, setEditModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const res = await axios.get("http://localhost:3000/services");
    setServices(res.data);
  };

  const handleAddService = async () => {
    if (!newService.serviceCode || !newService.serviceName || !newService.servicePrice) {
      alert("Please fill out all service fields.");
      return;
    }

    try {
      await axios.post("http://localhost:3000/addservice", {
        serviceCode: newService.serviceCode,
        serviceName: newService.serviceName,
        servicePrice: Number(newService.servicePrice)
      });

      setNewService({ serviceCode: "", serviceName: "", servicePrice: "" });
      fetchServices();
    } catch (err) {
      console.error(err);
      alert("Failed to add service");
    }
  };

  // DELETE
  const handleDelete = async (serviceCode) => {
    if (!window.confirm("Delete this service?")) return;

    try {
      await axios.delete(`http://localhost:3000/deleteservice/${serviceCode}`);
      fetchServices();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  // OPEN EDIT
  const openEdit = (service) => {
    setSelectedService(service);
    setEditModal(true);
  };

  // UPDATE
  const handleUpdate = async () => {
    try {
      await axios.put(
        `http://localhost:3000/updateservice/${selectedService.serviceCode}`,
        {
          serviceName: selectedService.serviceName,
          servicePrice: selectedService.servicePrice,
        }
      );

      setEditModal(false);
      fetchServices();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  const filtered = services.filter((s) =>
    s.serviceName.toLowerCase().includes(search.toLowerCase()) ||
    s.serviceCode.toString().includes(search)
  );

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-6">

        {/* HEADER */}
        <h1 className="text-3xl font-bold mb-4">Services Dashboard ⚙️</h1>

        {/* ADD SERVICE */}
        <div className="grid gap-4 mb-6 md:grid-cols-3">
          <input
            className="w-full p-3 rounded bg-gray-800 border border-gray-700"
            placeholder="Service code"
            value={newService.serviceCode}
            onChange={(e) => setNewService({ ...newService, serviceCode: e.target.value })}
          />
          <input
            className="w-full p-3 rounded bg-gray-800 border border-gray-700"
            placeholder="Service name"
            value={newService.serviceName}
            onChange={(e) => setNewService({ ...newService, serviceName: e.target.value })}
          />
          <div className="flex gap-2">
            <input
              className="flex-1 p-3 rounded bg-gray-800 border border-gray-700"
              placeholder="Price"
              type="number"
              value={newService.servicePrice}
              onChange={(e) => setNewService({ ...newService, servicePrice: e.target.value })}
            />
            <button
              onClick={handleAddService}
              className="bg-green-600 px-4 py-3 rounded"
            >
              Add
            </button>
          </div>
        </div>

        {/* SEARCH */}
        <input
          className="w-full p-3 mb-6 rounded bg-gray-800 border border-gray-700"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-gray-700">
            <thead className="bg-gray-800">
              <tr>
                <th className="p-3">Code</th>
                <th>Name</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((s) => (
                <tr key={s.serviceCode} className="border-t border-gray-700">
                  <td className="p-3 text-blue-400">{s.serviceCode}</td>
                  <td>{s.serviceName}</td>
                  <td className="text-green-400">{s.servicePrice} RWF</td>

                  <td className="flex gap-2 p-2">
                    <button
                      onClick={() => openEdit(s)}
                      className="bg-blue-600 px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(s.serviceCode)}
                      className="bg-red-600 px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* UPDATE MODAL */}
        {editModal && selectedService && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center">
            <div className="bg-gray-900 p-6 rounded w-96">

              <h2 className="text-xl mb-4">Update Service</h2>

              <input
                className="w-full p-2 mb-3 bg-gray-800"
                value={selectedService.serviceName}
                onChange={(e) =>
                  setSelectedService({
                    ...selectedService,
                    serviceName: e.target.value,
                  })
                }
              />

              <input
                className="w-full p-2 mb-3 bg-gray-800"
                value={selectedService.servicePrice}
                onChange={(e) =>
                  setSelectedService({
                    ...selectedService,
                    servicePrice: e.target.value,
                  })
                }
              />

              <div className="flex justify-between">
                <button
                  onClick={() => setEditModal(false)}
                  className="bg-gray-600 px-3 py-1"
                >
                  Cancel
                </button>

                <button
                  onClick={handleUpdate}
                  className="bg-green-600 px-3 py-1"
                >
                  Save
                </button>
              </div>

            </div>
          </div>
        )}

      </div>

      <Footer />
    </>
  );
}

export default Services;