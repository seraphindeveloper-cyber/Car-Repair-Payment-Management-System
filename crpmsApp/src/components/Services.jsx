import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";

function Services() {

  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");

  // FETCH SERVICES
  useEffect(() => {

    axios.get("http://localhost:3000/services")
      .then((res) => {
        setServices(res.data);
      })
      .catch((err) => {
        console.error(err);
      });

  }, []);

  // FILTER SERVICES
  const filteredServices = services.filter((service) =>

    service.serviceName.toLowerCase().includes(search.toLowerCase()) ||

    service.serviceCode.toString().toLowerCase().includes(search.toLowerCase()) ||

    service.plateNumber?.toLowerCase().includes(search.toLowerCase())

  );

  return (
    <>
      <Header />

      <div className="min-h-screen text-black text-center px-6 py-8">


        <div className="flex flex-col md:flex-row  text-black justify-between items-center gap-4 mb-8">

          <div className="text-center">
            <h2 className="text-3xl text-center font-bold">
              Services Management
            </h2>

            <p className="text-gray-800 mt-1">
              Search, manage and monitor all garage services
            </p>
          </div>

        </div>


        <div className="mb-6">

          <input
            type="text"
            placeholder="🔍 Search by service name, code or car plate..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/2  border-2 border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />    <Link to="/Addservice">
            <button className="bg-blue-600 hover:bg-blue-700 px-5 mt-10 py-3 rounded-lg font-semibold shadow-lg transition">
              + Add Service
            </button>

          </Link>


        </div>


        <div className="overflow-x-auto rounded-2xl shadow-2xl border border-gray-700">

          <table className="w-full">


            <thead className="bg-gray-700 text-right text-white">

              <tr className="">

                <th className="p-4 text-left">
                  Service Code
                </th>

                <th className="p-4 text-left">
                  Service Name
                </th>

                <th className="p-4 text-left">
                  Service Price
                </th>
                <th className="p-4 text-left">
                  Actions
                </th>
              </tr>

            </thead>


            <tbody>

              {filteredServices.length > 0 ? (

                filteredServices.map((service) => (

                  <tr
                    key={service.serviceCode}
                    className="border-t border-gray-700 hover:bg-gray-800 transition"
                  >

                    <td className="p-4 font-semibold text-blue-400">
                      {service.serviceCode}
                    </td>

                    <td className="p-4">
                      {service.serviceName}
                    </td>

                    <td className="p-4 text-green-400 font-semibold">
                      {service.servicePrice} RWF
                    </td>

                    <td className="p-4">
                      <Link to={`/updateservice/${service.serviceCode}`}>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded">
                          Edit
                        </button>
                      </Link>
                      <Link to={`/deleteservice/${service.serviceCode}`}>
                        <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded ml-2">
                          Delete
                        </button>
                      </Link>
                    </td>
                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="4"
                    className="text-center p-6 text-gray-400"
                  >
                    No services found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>


        <div className="mt-6 text-gray-400 text-sm">

          Total Services:
          <span className="text-white font-bold ml-2">
            {filteredServices.length}
          </span>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Services;