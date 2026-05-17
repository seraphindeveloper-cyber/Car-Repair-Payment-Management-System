import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

function Bookservice() {

    const navigate = useNavigate();

    // REGISTER NEW CAR
    const [newCar, setNewCar] = useState({
        plateNumber: "",
        type: "",
        model: "",
        driver_phone: "",
        manufactured_year: "",
        mechanic_name: "",
    });

    // BOOKING DATA
    const [booking, setBooking] = useState({
        plateNumber: "",
        serviceCode: "",
        serviceName: "",
        servicePrice: "",
        serviceDate: "",
    });

    const [cars, setCars] = useState([]);
    const [services, setServices] = useState([]);
    const [records, setRecords] = useState([]);

    // FETCH DATA
    useEffect(() => {

        fetchCars();

        axios.get("http://localhost:3000/services")
            .then((res) => setServices(res.data))
            .catch((err) => console.error(err));

        axios.get("http://localhost:3000/servicesrecord")
            .then((res) => setRecords(res.data))
            .catch((err) => console.error(err));

    }, []);

    const fetchCars = async () => {

        try {

            const res = await axios.get("http://localhost:3000/cars");

            setCars(res.data);

        } catch (error) {

            console.error(error);

        }

    };

    // REGISTER CAR INPUT
    const handleCarChange = (e) => {

        setNewCar({
            ...newCar,
            [e.target.name]: e.target.value,
        });

    };

    // BOOKING INPUT
    const handleBookingChange = (e) => {

        const { name, value } = e.target;

        if (name === "serviceCode") {

            const selectedService = services.find(
                (s) => s.serviceCode == value
            );

            setBooking({
                ...booking,
                serviceCode: value,
                serviceName: selectedService?.serviceName || "",
                servicePrice: selectedService?.servicePrice || "",
            });

        } else {

            setBooking({
                ...booking,
                [name]: value,
            });

        }

    };

    // REGISTER NEW CAR
    const saveCar = async (e) => {

        e.preventDefault();

        const today = new Date().toISOString().split("T")[0];

        const phoneRegex = /^[0-9]{10,15}$/;

        if (!phoneRegex.test(newCar.driver_phone)) {

            alert("Invalid phone number");

            return;

        }

        if (newCar.manufactured_year > today) {

            alert("Manufactured year cannot be future date");

            return;

        }

        try {

            await axios.post(
                "http://localhost:3000/addcar",
                newCar
            );

            alert("Car Registered Successfully 🚗");

            fetchCars();

            setNewCar({
                plateNumber: "",
                type: "",
                model: "",
                driver_phone: "",
                manufactured_year: "",
                mechanic_name: "",
            });

        } catch (error) {

            console.error(error);

            alert("Failed to register car");

        }

    };

    // BOOK SERVICE
    const finishBooking = async () => {

        try {

            const res = await axios.post(
                "http://localhost:3000/servicesrecord",
                {
                    serviceDate: booking.serviceDate,
                    serviceCode: booking.serviceCode,
                    plateNumber: booking.plateNumber,
                }
            );

            alert("Service booked successfully 🚘");

            navigate("/Payment", {
                state: {
                    amountPaid: booking.servicePrice,
                    recordNumber: res.data.recordNumber,
                },
            });

        } catch (error) {

            console.error(error);

            alert("Booking failed");

        }

    };

    return (

        <>
            <Header />

            <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-4 md:p-8">

                {/* PAGE HEADER */}
                <div className="mb-8">

                    <h1 className="text-3xl md:text-5xl font-black mb-3">
                        🚗 Car Service Booking Dashboard
                    </h1>

                    <p className="text-gray-400 max-w-2xl">
                        Register new cars, select existing vehicles,
                        assign services and continue directly to payment.
                    </p>

                </div>

                {/* STATS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                        <p className="text-gray-400 mb-2">
                            Registered Cars
                        </p>

                        <h2 className="text-4xl font-black text-blue-400">
                            {cars.length}
                        </h2>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                        <p className="text-gray-400 mb-2">
                            Available Services
                        </p>

                        <h2 className="text-4xl font-black text-amber-400">
                            {services.length}
                        </h2>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                        <p className="text-gray-400 mb-2">
                            Service Records
                        </p>

                        <h2 className="text-4xl font-black text-green-400">
                            {records.length}
                        </h2>
                    </div>

                </div>

                {/* MAIN CONTENT */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

                    {/* REGISTER NEW CAR */}
                    <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-2xl">

                        <h2 className="text-2xl font-bold mb-6">
                            ➕ Register New Car
                        </h2>

                        <form
                            onSubmit={saveCar}
                            className="space-y-4"
                        >

                            <input
                                type="text"
                                name="plateNumber"
                                placeholder="Plate Number"
                                value={newCar.plateNumber}
                                onChange={handleCarChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
                                required
                            />

                            <input
                                type="text"
                                name="type"
                                placeholder="Car Type"
                                value={newCar.type}
                                onChange={handleCarChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
                                required
                            />

                            <input
                                type="text"
                                name="model"
                                placeholder="Model"
                                value={newCar.model}
                                onChange={handleCarChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
                                required
                            />

                            <input
                                type="text"
                                name="driver_phone"
                                placeholder="Driver Phone"
                                value={newCar.driver_phone}
                                onChange={handleCarChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
                                required
                            />

                            <input
                                type="date"
                                name="manufactured_year"
                                value={newCar.manufactured_year}
                                onChange={handleCarChange}
                                max={new Date().toISOString().split("T")[0]}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
                                required
                            />

                            <input
                                type="text"
                                name="mechanic_name"
                                placeholder="Mechanic Name"
                                value={newCar.mechanic_name}
                                onChange={handleCarChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
                                required
                            />

                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded-xl font-bold"
                            >
                                Save Car
                            </button>

                        </form>

                    </div>

                    {/* BOOK SERVICE */}
                    <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-2xl">

                        <h2 className="text-2xl font-bold mb-6">
                            🔧 Book Service
                        </h2>

                        <div className="space-y-4">

                            <select
                                name="plateNumber"
                                value={booking.plateNumber}
                                onChange={handleBookingChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
                            >

                                <option value="">
                                    Select Registered Car
                                </option>

                                {cars.map((car) => (

                                    <option
                                        key={car.plateNumber}
                                        value={car.plateNumber}
                                    >
                                        {car.plateNumber} - {car.model}
                                    </option>

                                ))}

                            </select>

                            <select
                                name="serviceCode"
                                value={booking.serviceCode}
                                onChange={handleBookingChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
                            >

                                <option value="">
                                    Select Service
                                </option>

                                {services.map((s) => (

                                    <option
                                        key={s.serviceCode}
                                        value={s.serviceCode}
                                    >
                                        {s.serviceName} - {s.servicePrice} RWF
                                    </option>

                                ))}

                            </select>

                            {booking.servicePrice && (

                                <div className="bg-green-900/30 border border-green-700 rounded-2xl p-5">

                                    <p className="text-gray-300">
                                        Amount To Pay
                                    </p>

                                    <h3 className="text-4xl font-black text-green-400">
                                        {booking.servicePrice} RWF
                                    </h3>

                                </div>

                            )}

                            <input
                                type="date"
                                name="serviceDate"
                                value={booking.serviceDate}
                                onChange={handleBookingChange}
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
                            />

                            <button
                                onClick={finishBooking}
                                className="w-full bg-amber-500 hover:bg-amber-600 transition text-black font-black py-3 rounded-xl"
                            >
                                ✔ Confirm Booking
                            </button>

                        </div>

                    </div>

                </div>

                {/* RECENT CARS */}
                <div className="mt-10 bg-gray-900 border border-gray-800 rounded-3xl p-6">

                    <div className="flex items-center justify-between mb-6">

                        <h2 className="text-2xl font-bold">
                            🚘 Recent Registered Cars
                        </h2>

                        <span className="text-gray-400">
                            {cars.length} Cars
                        </span>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

                        {cars.slice(0, 6).map((car) => (

                            <div
                                key={car.plateNumber}
                                className="bg-gray-800 rounded-2xl p-5 border border-gray-700"
                            >

                                <h3 className="text-xl font-bold text-amber-400">
                                    {car.plateNumber}
                                </h3>

                                <p className="text-gray-300 mt-2">
                                    {car.type} • {car.model}
                                </p>

                                <p className="text-gray-400 text-sm mt-2">
                                    👨‍🔧 {car.mechanic_name}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

            <Footer />
        </>

    );
}

export default Bookservice;