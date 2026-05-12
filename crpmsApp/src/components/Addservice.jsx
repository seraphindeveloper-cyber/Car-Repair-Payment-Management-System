import React, { useState } from "react";
import axios from "axios";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

function AddService() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        serviceCode: "",
        serviceName: "",
        servicePrice: ""
    });


    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "http://localhost:3000/addservice",
                form
            );

            alert("Service added successfully 🔧");

            setForm({
                serviceCode: "",
                serviceName: "",
                servicePrice: ""
            });

            navigate("/Services");

        } catch (err) {

            console.error(err);
            alert("Failed to add service");

        }
    };

    return (
            <>
            <Header />
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4 py-10">

                <div className="w-full max-w-lg bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl p-8 text-white">

                    <div className="text-center mb-8">

                        <h1 className="text-3xl font-bold">
                            Add New Service
                        </h1>

                        <p className="text-gray-400 mt-2">
                            Create and manage repair services for your garage system.
                        </p>

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-5"
                    >

                        <div className="flex flex-col gap-2">

                            <label className="font-semibold text-sm">
                                Service Code
                            </label>

                            <input
                                type="text"
                                name="serviceCode"
                                value={form.serviceCode}
                                onChange={handleChange}
                                placeholder="Enter service code"
                                className="bg-gray-700 border border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />

                        </div>

                        <div className="flex flex-col gap-2">

                            <label className="font-semibold text-sm">
                                Service Name
                            </label>

                            <input
                                type="text"
                                name="serviceName"
                                value={form.serviceName}
                                onChange={handleChange}
                                placeholder="Oil Change, Engine Repair..."
                                className="bg-gray-700 border border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />

                        </div>

                        <div className="flex flex-col gap-2">

                            <label className="font-semibold text-sm">
                                Service Price (RWF)
                            </label>

                            <input
                                type="number"
                                name="servicePrice"
                                value={form.servicePrice}
                                onChange={handleChange}
                                placeholder="Enter amount"
                                className="bg-gray-700 border border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />

                        </div>

                        <div className="flex gap-4 mt-4">


                            <button
                                type="submit"
                                className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition font-semibold"
                            >
                                Save Service
                            </button>

                        </div>

                    </form>

                    <div className="mt-8 bg-gray-700 rounded-xl p-4 text-sm text-gray-300">

                        <h3 className="font-bold text-white mb-2">
                            Service Management Tips
                        </h3>

                        <ul className="space-y-1">
                            <li>✔ Use unique service codes</li>
                            <li>✔ Set correct pricing</li>
                            <li>✔ Keep service names clear</li>
                            <li>✔ Update prices when needed</li>
                        </ul>

                    </div>

                </div>
            </div>
          
        </>
    );
}

export default AddService;