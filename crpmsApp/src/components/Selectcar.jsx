import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

function Steps() {
    const [step, setStep] = useState(1);
    const navigate = useNavigate();

    const [data, setData] = useState({
        plateNumber: "",
        serviceCode: "",
        serviceName: "",
        servicePrice: "",
        serviceDate: "",
    });

    const [cars, setCars] = useState([]);
    const [services, setServices] = useState([]);

    useEffect(() => {
        axios
            .get("http://localhost:3000/cars")
            .then((res) => setCars(res.data))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        axios
            .get("http://localhost:3000/services")
            .then((res) => setServices(res.data))
            .catch((err) => console.error(err));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "serviceCode") {
            const selectedService = services.find((s) => s.serviceCode == value);

            setData({
                ...data,
                serviceCode: value,
                serviceName: selectedService?.serviceName || "",
                servicePrice: selectedService?.servicePrice || "",
            });
        } else {
            setData({
                ...data,
                [name]: value,
            });
        }
    };

    const next = () => setStep((prev) => prev + 1);
    const back = () => setStep((prev) => prev - 1);

    const finish = async () => {
        try {
            const res = await axios.post("http://localhost:3000/servicesrecord", {
                serviceDate: data.serviceDate,
                serviceCode: data.serviceCode,
                plateNumber: data.plateNumber,
            });

            alert("Service booked successfully 🚗");

            navigate("/Payment", {
                state: {
                    amountPaid: data.servicePrice,
                    recordNumber: res.data.recordNumber,
                },
            });
        } catch (err) {
            console.error(err);
            alert("Booking failed");
        }
    };

    return (
        <>
            <Header />

            <div className="min-h-screen bg-gradient-to-br text-white from-gray-700 to-gray-900 p-4 sm:p-6">
                <div className="mx-auto w-full max-w-2xl text-white rounded-3xl border border-gray-700 bg-gray-900 p-6 shadow-2xl sm:p-8">
                    <h2 className="text-3xl font-bold text-center mb-2">🚘 Book Car Service</h2>

                    <p className="text-center text-gray-400 mb-8">
                        Select your car, choose service, confirm booking and continue to payment.
                    </p>

                    <div className="grid grid-cols-1 gap-3 text-sm font-semibold mb-10 sm:grid-cols-3">
                        <div
                            className={`rounded-2xl p-4 text-center ${step >= 1 ? "bg-amber-500 text-black font-bold" : "bg-gray-800 text-gray-500"
                                }`}
                        >
                            
                            Select Car
                        </div>

                        <div
                            className={`rounded-2xl p-4 text-center ${step >= 2 ? "bg-amber-500 text-black font-bold" : "bg-gray-800 text-gray-500"
                                }`}
                        >
                            Select Service
                        </div>
                        <div
                            className={`rounded-2xl p-4 text-center ${step >= 3 ? "bg-amber-500 text-black font-bold" : "bg-gray-800 text-gray-500"
                                }`}
                        >
                            Confirm
                        </div>
                    </div>

                    {step === 1 && (
                        <div className="flex flex-col gap-4">
                            <label className="font-semibold">Select Registered Car</label>

                            <select
                                name="plateNumber"
                                value={data.plateNumber}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-600 bg-gray-800 p-3 text-white"
                            >
                                <option value="">-- Select Car --</option>
                                {cars.map((car) => (
                                    <option key={car.plateNumber} value={car.plateNumber}>
                                        {car.plateNumber} - {car.model}
                                    </option>
                                ))}
                            </select>

                            <button
                                onClick={next}
                                className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700"
                            >
                                Continue →
                            </button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="flex flex-col gap-4">
                            <label className="font-semibold">Select Service</label>

                            <select
                                name="serviceCode"
                                value={data.serviceCode}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-600 bg-gray-800 p-3 text-white"
                            >
                                <option value="">-- Select Service --</option>
                                {services.map((s) => (
                                    <option key={s.serviceCode} value={s.serviceCode} className="text-black">
                                        {s.serviceName} - {s.servicePrice} RWF
                                    </option>
                                ))}
                            </select>

                            {data.servicePrice && (
                                <>
                                    <div className="rounded-xl bg-gray-800 p-4">
                                        <p className="text-sm text-gray-300">Amount to Pay</p>
                                        <h3 className="text-2xl font-bold text-green-400">
                                            {data.servicePrice} RWF
                                        </h3>
                                    </div>

                                    <input
                                        type="date"
                                        name="serviceDate"
                                        value={data.serviceDate}
                                        onChange={handleChange}
                                        className="w-full rounded-lg border border-gray-600 bg-gray-800 p-3 text-white"
                                        required
                                    />
                                </>
                            )}

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <button
                                    onClick={back}
                                    className="w-full rounded-lg bg-gray-600 px-4 py-3 text-white hover:bg-gray-700 sm:w-auto"
                                >
                                    ← Back
                                </button>

                                <button
                                    onClick={next}
                                    className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700 sm:w-auto"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="flex flex-col gap-6">
                            <h3 className="text-2xl font-bold text-center">Confirm Booking</h3>

                            <div className="rounded-2xl bg-gray-800 p-6 text-sm space-y-3">
                                <p>
                                    <strong>Plate Number:</strong> {data.plateNumber}
                                </p>
                                <p>
                                    <strong>Service:</strong> {data.serviceName}
                                </p>
                                <p>
                                    <strong>Amount:</strong> {data.servicePrice} RWF
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                                <button
                                    onClick={back}
                                    className="w-full rounded-lg bg-gray-600 px-4 py-3 text-white hover:bg-gray-700 sm:w-auto"
                                >
                                    ← Back
                                </button>

                                <button
                                    onClick={finish}
                                    className="w-full rounded-lg bg-green-600 px-4 py-3 text-white hover:bg-green-700 sm:w-auto"
                                >
                                    ✔ Confirm & Pay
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