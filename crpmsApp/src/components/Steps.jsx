import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link, Outlet } from "react-router-dom";
import Header from "./Header";

function Steps() {
    const [step, setStep] = useState(1);
    const navigate = useNavigate();

    const [data, setData] = useState({
        plateNumber: "",
        type: "",
        model: "",
        driver_phone: "",
        manufactured_year: "",
        mechanic_name: "",
        serviceCode: "",
        serviceDate: "",
    });

    const [services, setServices] = useState([]);

    useEffect(() => {
        axios
            .get("http://localhost:3000/services")
            .then((res) => setServices(res.data))
            .catch((err) => console.error(err));
    }, []);

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    const next = () => setStep((prev) => prev + 1);
    const back = () => setStep((prev) => prev - 1);

    const saveCar = async () => {
        try {
            await axios.post("http://localhost:3000/addcar", data);
            next();
            alert("Car saved successfully! 🚗 Next");
        } catch (err) {
            console.error(err);
            alert("Failed to save car");
        }
    };

    const finish = async () => {
        try {
            await axios.post("http://localhost:3000/servicesrecord", {
                serviceDate: data.serviceDate,
                serviceCode: data.serviceCode,
                plateNumber: data.plateNumber,
            });
            alert("Service booked successfully 🚗");
            navigate("/Payment");
        } catch (err) {
            console.error(err);
            alert("Booking failed");
        }
    };

    return (
        <>
            <Header />
            <div className="min-h-screen bg-gradient-to-br from-gray-700 text-white to-gray-800 py-6">
                <div className="mx-auto w-full max-w-xl rounded-xl border text-white border-gray-700 bg-gray-900 p-6 shadow-2xl sm:p-8">
                    <h2 className="text-2xl font-bold text-center mb-4">Book Car Service 🚗</h2>

                    <div className="grid grid-cols-2 gap-3 text-sm font-medium mb-6 sm:grid-cols-4">
                        <div
                            className={`rounded-xl p-3 text-center ${step >= 1 ? "bg-blue-600 text-white" : "bg-gray-800 text-white"
                                }`}
                        >
                            Car
                        </div>
                        <div
                            className={`rounded-xl p-3 text-center ${step >= 2 ? "bg-blue-600 text-white" : "bg-gray-800 text-white"
                                }`}
                        >
                            Driver
                        </div>
                        <div
                            className={`rounded-xl p-3 text-center ${step >= 3 ? "bg-blue-600 text-white" : "bg-gray-800 text-white"
                                }`}
                        >
                            Service
                        </div>
                        <div
                            className={`rounded-xl p-3 text-center ${step === 4 ? "bg-blue-600 text-white" : "bg-gray-800 text-white"
                                }`}
                        >
                            Confirm
                        </div>
                    </div>

                    {step === 1 && (
                        <div className="flex flex-col text-white gap-3">
                            <input
                                name="plateNumber"
                                placeholder="Plate Number"
                                onChange={handleChange}
                                className="w-full border border-gray-700 bg-gray-900 p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
                            />
                            <input
                                name="type"
                                placeholder="Car Type"
                                onChange={handleChange}
                                className="w-full border border-gray-700 bg-gray-900 p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
                            />
                            <input
                                name="model"
                                placeholder="Model"
                                onChange={handleChange}
                                className="w-full border border-gray-700 bg-gray-900 p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
                            />

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <button
                                    onClick={back}
                                    className="w-full rounded-lg bg-gray-600 px-4 py-2 text-white hover:bg-gray-700 sm:w-auto"
                                >
                                    ← Back
                                </button>

                                <span className="text-sm text-gray-300">
                                    already car registered?{" "}
                                    <Link to="/SelectCar" className="text-blue-300 hover:text-blue-400">
                                        Select car
                                    </Link>
                                    <Outlet />
                                </span>

                                <button
                                    onClick={next}
                                    className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 sm:w-auto"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="flex flex-col gap-3">
                            <input
                                name="driver_phone"
                                placeholder="Driver Phone"
                                onChange={handleChange}
                                className="w-full border border-gray-700 bg-gray-900 p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
                            />
                            <label className="text-sm text-white">Manufactured Year</label>
                            <input
                                name="manufactured_year"
                                type="date"
                                onChange={handleChange}
                                className="w-full border border-gray-700 bg-gray-900 p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
                            />
                            <input
                                name="mechanic_name"
                                placeholder="Mechanic Name"
                                onChange={handleChange}
                                className="w-full border border-gray-700 bg-gray-900 p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
                            />

                            <button
                                onClick={saveCar}
                                className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700"
                            >
                                Save Car & Continue →
                            </button>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="flex flex-col gap-3">
                            <label className="text-sm font-semibold text-white">Select Service</label>

                            <select
                                name="serviceCode"
                                value={data.serviceCode}
                                onChange={handleChange}
                                className="w-full border border-gray-700 bg-gray-900 p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
                            >
                                <option value="">Select Service</option>
                                {services.map((s) => (
                                    <option className="text-white" key={s.serviceCode} value={s.serviceCode}>
                                        {s.serviceName} - {s.servicePrice} RWF
                                    </option>
                                ))}
                            </select>

                            <input
                                type="date"
                                name="serviceDate"
                                value={data.serviceDate}
                                onChange={handleChange}
                                className="w-full border border-gray-700 bg-gray-900 p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
                                required
                            />

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <button
                                    onClick={back}
                                    className="w-full rounded-lg bg-gray-600 px-4 py-2 text-white hover:bg-gray-700 sm:w-auto"
                                >
                                    ← Back
                                </button>

                                <button
                                    onClick={next}
                                    className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 sm:w-auto"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="flex flex-col gap-4 text-center">
                            <h3 className="font-bold text-lg">Confirm Booking</h3>

                            <div className="rounded-xl bg-gray-800 p-4 text-left text-sm">
                                <p>
                                    <strong>Plate:</strong> {data.plateNumber}
                                </p>
                                <p>
                                    <strong>Model:</strong> {data.model}
                                </p>
                                <p>
                                    <strong>Service Code:</strong> {data.serviceCode}
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                                <button
                                    onClick={back}
                                    className="w-full rounded-lg bg-gray-700 px-4 py-2 text-white hover:bg-gray-600 sm:w-auto"
                                >
                                    ← Back
                                </button>

                                <button
                                    onClick={finish}
                                    className="w-full rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 sm:w-auto"
                                >
                                    ✔ Finish Booking
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default Steps;