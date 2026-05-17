import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Home = () => {

  const navigate = useNavigate();

  // ACTIVE USER


  // DASHBOARD STATES
  const [cars, setCars] = useState([]);
  const [services, setServices] = useState([]);
  const [payments, setPayments] = useState([]);
  const [records, setRecords] = useState([]);

  // FETCH DATA
  useEffect(() => {

    axios.get("http://localhost:3000/cars")
      .then(res => setCars(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:3000/services")
      .then(res => setServices(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:3000/payments")
      .then(res => setPayments(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:3000/servicesrecord")
      .then(res => setRecords(res.data))
      .catch(err => console.error(err));

  }, []);

  // TOTAL PAYMENT
  const totalRevenue = payments.reduce(
    (total, p) => total + Number(p.amountPaid),
    0
  );

  // LOGOUT
  const logout = () => {

    localStorage.removeItem("user");

    navigate("/login", { replace: true });

  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">

        {/* TOP DASHBOARD HEADER */}
        <div className="border-b border-gray-800 px-4 py-6 md:px-8 md:py-8">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">
              🚘 CRPMS Dashboard
            </h1>
            <p className="text-gray-400 mt-1 md:mt-2 text-sm md:text-base">
              Car Repair & Payment Management System
            </p>
          </div>
        </div>

        {/* DASHBOARD BODY */}
        <div className="px-4 py-6 md:px-8 md:py-10">

          {/* STATISTICS - Mobile first grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-8">

            {/* TOTAL CARS */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg">
              <h3 className="text-gray-400 text-xs md:text-sm mb-2">
                Registered Cars
              </h3>
              <h1 className="text-3xl md:text-5xl font-bold text-blue-500">
                {cars.length}
              </h1>
            </div>

            {/* TOTAL SERVICES */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg">
              <h3 className="text-gray-400 text-xs md:text-sm mb-2">
                Available Services
              </h3>
              <h1 className="text-3xl md:text-5xl font-bold text-yellow-400">
                {services.length}
              </h1>
            </div>

            {/* TOTAL BOOKINGS */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg">
              <h3 className="text-gray-400 text-xs md:text-sm mb-2">
                Service Records
              </h3>
              <h1 className="text-3xl md:text-5xl font-bold text-green-500">
                {records.length}
              </h1>
            </div>

            {/* TOTAL PAYMENTS */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg">
              <h3 className="text-gray-400 text-xs md:text-sm mb-2">
                Total Revenue
              </h3>
              <h1 className="text-2xl md:text-4xl font-bold text-purple-500">
                {totalRevenue} RWF
              </h1>
            </div>

          </div>

          {/* SYSTEM OVERVIEW - Mobile first grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

            {/* RECENT CARS */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl">

              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg md:text-2xl font-bold">
                  🚗 Recent Cars
                </h2>
                <Link to="/Cars" className="text-blue-400 hover:text-blue-300 text-sm md:text-base">
                  View All
                </Link>
              </div>

              <div className="space-y-3">
                {cars.slice(0, 5).map((car) => (
                  <div
                    key={car.plateNumber}
                    className="bg-gray-800 rounded-xl p-3 md:p-4 flex justify-between items-center text-sm md:text-base"
                  >
                    <div>
                      <h3 className="font-bold">{car.plateNumber}</h3>
                      <p className="text-gray-400 text-xs md:text-sm">
                        {car.type} - {car.model}
                      </p>
                    </div>
                    <span className="bg-blue-600 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm">
                      Active
                    </span>
                  </div>
                ))}
              </div>

            </div>

            {/* RECENT PAYMENTS */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl">

              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg md:text-2xl font-bold">
                  💰 Recent Payments
                </h2>
                <Link to="/Payment" className="text-green-400 hover:text-green-300 text-sm md:text-base">
                  View All
                </Link>
              </div>

              <div className="space-y-3">
                {payments.slice(0, 5).map((payment) => (
                  <div
                    key={payment.paymentNumber}
                    className="bg-gray-800 rounded-xl p-3 md:p-4 flex justify-between items-center text-sm md:text-base"
                  >
                    <div>
                      <h3 className="font-bold">{payment.amountPaid} RWF</h3>
                      <p className="text-gray-400 text-xs md:text-sm">
                        {payment.plateNumber} • {payment.serviceName}
                      </p>
                    </div>
                    <span className="text-green-400 font-bold text-xs md:text-sm">
                      Paid
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>

          {/* QUICK ACTIONS - Mobile first grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">

            <Link to="/Bookservice" className="group">
              <div className="bg-blue-700 hover:bg-blue-800 transition rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl cursor-pointer">
                <h2 className="text-lg md:text-2xl font-bold mb-2">
                  🔧 Book Service
                </h2>
                <p className="text-blue-100 text-xs md:text-sm">
                  Register and assign repair services to cars
                </p>
              </div>
            </Link>

            <Link to="/Cars" className="group">
              <div className="bg-gray-800 hover:bg-gray-700 transition rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl cursor-pointer">
                <h2 className="text-lg md:text-2xl font-bold mb-2">
                  🚗 Manage Cars
                </h2>
                <p className="text-gray-300 text-xs md:text-sm">
                  View, update and track registered cars
                </p>
              </div>
            </Link>

            <Link to="/Payment" className="group">
              <div className="bg-green-700 hover:bg-green-800 transition rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl cursor-pointer">
                <h2 className="text-lg md:text-2xl font-bold mb-2">
                  💳 Payments
                </h2>
                <p className="text-green-100 text-xs md:text-sm">
                  Record and monitor all system payments
                </p>
              </div>
            </Link>

            <Link to="/Reports" className="group">
              <div className="bg-purple-700 hover:bg-purple-800 transition rounded-xl md:rounded-2xl p-4 md:p-6 shadow-xl cursor-pointer">
                <h2 className="text-lg md:text-2xl font-bold mb-2">
                  📊 Reports
                </h2>
                <p className="text-purple-100 text-xs md:text-sm">
                  Generate complete repair and payment reports
                </p>
              </div>
            </Link>

          </div>

          {/* SYSTEM FEATURES - Mobile first grid */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl md:rounded-2xl p-4 md:p-8 shadow-xl">

            <h2 className="text-xl md:text-3xl font-bold mb-4 md:mb-6">
              ⚙️ System Features
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

              <div className="bg-gray-800 rounded-xl p-4 md:p-5">
                <h3 className="font-bold text-blue-400 mb-2">
                  Car Management
                </h3>
                <p className="text-gray-400 text-xs md:text-sm">
                  Register, edit and track all vehicles
                </p>
              </div>

              <div className="bg-gray-800 rounded-xl p-4 md:p-5">
                <h3 className="font-bold text-green-400 mb-2">
                  Payment Tracking
                </h3>
                <p className="text-gray-400 text-xs md:text-sm">
                  Monitor financial records and invoices
                </p>
              </div>

              <div className="bg-gray-800 rounded-xl p-4 md:p-5">
                <h3 className="font-bold text-yellow-400 mb-2">
                  Service Booking
                </h3>
                <p className="text-gray-400 text-xs md:text-sm">
                  Assign services to customer vehicles
                </p>
              </div>

              <div className="bg-gray-800 rounded-xl p-4 md:p-5">
                <h3 className="font-bold text-purple-400 mb-2">
                  Smart Reports
                </h3>
                <p className="text-gray-400 text-xs md:text-sm">
                  Generate service and payment analytics
                </p>
              </div>

            </div>

          </div>

        </div>

        <Outlet />
        <Footer />

      </div>
    </>
  );
};

export default Home;