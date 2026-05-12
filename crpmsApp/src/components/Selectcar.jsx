import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

function Steps() {

    const [step, setStep] = useState(1);
    const navigate = useNavigate();

    // FORM DATA
    const [data, setData] = useState({
        plateNumber: "",
        serviceCode: "",
        serviceName: "",
        servicePrice: ""
    });

    // CARS
    const [cars, setCars] = useState([]);

    // SERVICES
    const [services, setServices] = useState([]);

    // FETCH CARS
    useEffect(() => {
        axios.get("http://localhost:3000/cars")
            .then(res => setCars(res.data))
            .catch(err => console.error(err));
    }, []);

    // FETCH SERVICES
    useEffect(() => {
        axios.get("http://localhost:3000/services")
            .then(res => setServices(res.data))
            .catch(err => console.error(err));
    }, []);

    // HANDLE INPUT CHANGE
    const handleChange = (e) => {

        const { name, value } = e.target;

        // SERVICE SELECT
        if (name === "serviceCode") {

            const selectedService = services.find(
                (s) => s.serviceCode == value
            );

            setData({
                ...data,
                serviceCode: value,
                serviceName: selectedService?.serviceName || "",
                servicePrice: selectedService?.servicePrice || ""
            });

        } else {

            setData({
                ...data,
                [name]: value
            });
        }
    };

    // NEXT STEP
    const next = () => {
        setStep(prev => prev + 1);
    };

    // BACK STEP
    const back = () => {
        setStep(prev => prev - 1);
    };

    // FINISH BOOKING
    const finish = async () => {

        try {

            const today = new Date().toISOString().split('T')[0];

            // SAVE SERVICE RECORD
            const res = await axios.post(
                "http://localhost:3000/servicesrecord",
                {
                    serviceDate: today,
                    serviceCode: data.serviceCode,
                    plateNumber: data.plateNumber
                }
            );

            alert("Service booked successfully 🚗");

            // GO TO PAYMENT PAGE
            navigate("/Payment", {
                state: {
                    amountPaid: data.servicePrice,
                    recordNumber: res.data.recordNumber
                }
            });

        } catch (err) {
            console.error(err);
            alert("Booking failed");
        }
    };

    return (
        <>
            <Header />

            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900 p-6">

                <div className="w-full max-w-2xl bg-gray-800 text-white rounded-2xl shadow-2xl border border-gray-700 p-8">

                    {/* TITLE */}
                    <h2 className="text-3xl font-bold text-center mb-2">
                        🚘 Book Car Service
                    </h2>

                    <p className="text-center text-gray-400 mb-8">
                        Select your car, choose service, confirm booking and continue to payment.
                    </p>

                    {/* STEP INDICATOR */}
                    <div className="flex justify-between items-center mb-10 text-sm font-semibold">

                        <div className="flex-1 text-center">
                            <span className={step >= 1 ? "text-blue-400" : "text-gray-500"}>
                                Select Car
                            </span>
                            <hr className="mt-2 border-gray-600" />
                        </div>

                        <div className="flex-1 text-center">
                            <span className={step >= 2 ? "text-blue-400" : "text-gray-500"}>
                                Select Service
                            </span>
                            <hr className="mt-2 border-gray-600" />
                        </div>

                        <div className="flex-1 text-center">
                            <span className={step >= 3 ? "text-blue-400" : "text-gray-500"}>
                                Confirm
                            </span>
                            <hr className="mt-2 border-gray-600" />
                        </div>

                    </div>

                    {/* STEP 1 */}
                    {step === 1 && (

                        <div className="flex flex-col gap-4">

                            <label className="font-semibold">
                                Select Registered Car
                            </label>

                            <select
                                name="plateNumber"
                                value={data.plateNumber}
                                onChange={handleChange}
                                className="p-3 rounded-lg bg-gray-700 border border-gray-600"
                            >
                                <option value="">
                                    -- Select Car --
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

                            <button
                                onClick={next}
                                className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold mt-4 transition"
                            >
                                Continue →
                            </button>

                        </div>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (

                        <div className="flex flex-col gap-4">

                            <label className="font-semibold">
                                Select Service
                            </label>

                            <select
                                name="serviceCode"
                                value={data.serviceCode}
                                onChange={handleChange}
                                className="p-3 rounded-lg bg-gray-700 border border-gray-600"
                            >
                                <option value="">
                                    -- Select Service --
                                </option>

                                {services.map((s) => (
                                    <option
                                        key={s.serviceCode}
                                        value={s.serviceCode}
                                        className="text-black"
                                    >
                                        {s.serviceName} - {s.servicePrice} RWF
                                    </option>
                                ))}
                            </select>

                            {/* SERVICE PRICE */}
                            {data.servicePrice && (
                                <div className="bg-gray-700 p-4 rounded-lg">
                                    <p className="text-sm text-gray-300">
                                        Amount to Pay
                                    </p>

                                    <h3 className="text-2xl font-bold text-green-400">
                                        {data.servicePrice} RWF
                                    </h3>
                                </div>
                            )}

                            <div className="flex justify-between mt-4">

                                <button
                                    onClick={back}
                                    className="bg-gray-600 hover:bg-gray-700 px-5 py-2 rounded-lg"
                                >
                                    ← Back
                                </button>

                                <button
                                    onClick={next}
                                    className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
                                >
                                    Next →
                                </button>

                            </div>

                        </div>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (

                        <div className="flex flex-col gap-6">

                            <h3 className="text-2xl font-bold text-center">
                                Confirm Booking
                            </h3>

                            <div className="bg-gray-700 rounded-xl p-6 text-sm space-y-3">

                                <p>
                                    <strong>Plate Number:</strong>
                                    {" "}
                                    {data.plateNumber}
                                </p>

                                <p>
                                    <strong>Service:</strong>
                                    {" "}
                                    {data.serviceName}
                                </p>

                                <p>
                                    <strong>Amount:</strong>
                                    {" "}
                                    {data.servicePrice} RWF
                                </p>

                            </div>

                            <div className="flex justify-between">

                                <button
                                    onClick={back}
                                    className="bg-gray-600 hover:bg-gray-700 px-5 py-2 rounded-lg"
                                >
                                    ← Back
                                </button>

                                <button
                                    onClick={finish}
                                    className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg font-semibold"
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