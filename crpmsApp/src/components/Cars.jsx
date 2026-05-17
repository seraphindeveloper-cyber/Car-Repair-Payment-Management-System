import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Cars() {

    const navigate = useNavigate();

    // FORM STATE
    const [form, setForm] = useState({
        plateNumber: "",
        type: "",
        model: "",
        driver_phone: "",
        manufactured_year: "",
        mechanic_name: "",
    });

    // CARS STATE
    const [cars, setCars] = useState([]);
    const [search, setSearch] = useState("");

    // FETCH CARS
    const fetchCars = async () => {
        try {
            const res = await axios.get("http://localhost:3000/cars");
            setCars(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    // HANDLE INPUT
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    // SAVE CAR
    const handleSubmit = async (e) => {

        e.preventDefault();

        const today = new Date().toISOString().split("T")[0];

        // PHONE VALIDATION
        const phoneRegex = /^[0-9]{10,15}$/;

        if (!phoneRegex.test(form.driver_phone)) {
            alert("Invalid phone number");
            return;
        }

        // FUTURE DATE VALIDATION
        if (form.manufactured_year > today) {
            alert("Manufactured year cannot be future date");
            return;
        }

        try {

            await axios.post(
                "http://localhost:3000/addcar",
                form
            );

            alert("Car Registered Successfully 🚗");

            setForm({
                plateNumber: "",
                type: "",
                model: "",
                driver_phone: "",
                manufactured_year: "",
                mechanic_name: "",
            });

            fetchCars();

        } catch (error) {
            console.error(error);
            alert("Failed to register car");
        }
    };

    // DELETE
    const handleDelete = async (plateNumber) => {

        const confirmDelete = window.confirm(
            "Delete this car?"
        );

        if (!confirmDelete) return;

        try {

            await axios.delete(
                `http://localhost:3000/deletecar/${plateNumber}`
            );

            fetchCars();

        } catch (error) {
            console.error(error);
        }
    };

    // FILTERED CARS
    const filteredCars = cars.filter((car) =>
        car.plateNumber.toLowerCase().includes(search.toLowerCase()) ||
        car.model.toLowerCase().includes(search.toLowerCase()) ||
        car.type.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Header />

            <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white px-4 py-6">

                {/* PAGE TITLE */}
                <div className="mb-8">

                    <h1 className="text-3xl md:text-5xl font-black">
                        🚗 Cars Dashboard
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Register and manage all system vehicles
                    </p>

                </div>

                {/* DASHBOARD STATS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                        <h2 className="text-gray-400 text-sm">
                            Total Cars
                        </h2>

                        <h1 className="text-5xl font-bold text-amber-400 mt-3">
                            {cars.length}
                        </h1>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                        <h2 className="text-gray-400 text-sm">
                            Toyota Cars
                        </h2>

                        <h1 className="text-5xl font-bold text-blue-400 mt-3">
                            {
                                cars.filter(c =>
                                    c.type?.toLowerCase().includes("toyota")
                                ).length
                            }
                        </h1>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                        <h2 className="text-gray-400 text-sm">
                            Volvo
                        </h2>

                        <h1 className="text-5xl font-bold text-green-400 mt-3">
                            {
                                cars.filter(c =>
                                    c.type?.toLowerCase().includes("volvo")
                                ).length
                            }
                        </h1>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                        <h2 className="text-gray-400 text-sm">
                            BMW
                        </h2>

                        <h1 className="text-5xl font-bold text-purple-400 mt-3">
                            {
                                cars.filter(c =>
                                    c.model?.toLowerCase().includes("tesla")
                                ).length
                            }
                        </h1>
                    </div>

                </div>

                {/* MAIN GRID */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                    {/* LEFT FORM */}
                    <div className="xl:col-span-1">

                        <form
                            onSubmit={handleSubmit}
                            className="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 sticky top-24"
                        >

                            <h2 className="text-2xl font-bold mb-2">
                                ➕ Register Car
                            </h2>

                            <input
                                type="text"
                                name="plateNumber"
                                value={form.plateNumber}
                                onChange={handleChange}
                                placeholder="Plate Number"
                                required
                                className="bg-gray-800 border border-gray-700 p-3 rounded-xl"
                            />

                            <input
                                type="text"
                                name="type"
                                value={form.type}
                                onChange={handleChange}
                                placeholder="Car Type"
                                required
                                className="bg-gray-800 border border-gray-700 p-3 rounded-xl"
                            />

                            <input
                                type="text"
                                name="model"
                                value={form.model}
                                onChange={handleChange}
                                placeholder="Model"
                                required
                                className="bg-gray-800 border border-gray-700 p-3 rounded-xl"
                            />

                            <input
                                type="text"
                                name="driver_phone"
                                value={form.driver_phone}
                                onChange={handleChange}
                                placeholder="Driver Phone"
                                required
                                className="bg-gray-800 border border-gray-700 p-3 rounded-xl"
                            />

                            <input
                                type="date"
                                name="manufactured_year"
                                value={form.manufactured_year}
                                onChange={handleChange}
                                required
                                max={new Date().toISOString().split("T")[0]}
                                className="bg-gray-800 border border-gray-700 p-3 rounded-xl"
                            />

                            <input
                                type="text"
                                name="mechanic_name"
                                value={form.mechanic_name}
                                onChange={handleChange}
                                placeholder="Mechanic Name"
                                required
                                className="bg-gray-800 border border-gray-700 p-3 rounded-xl"
                            />

                            <button
                                type="submit"
                                className="bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-xl transition"
                            >
                                Save Car
                            </button>

                        </form>

                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="xl:col-span-2">

                        {/* SEARCH */}
                        <div className="mb-6">

                            <input
                                type="text"
                                placeholder="🔎 Search cars..."
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-700 p-4 rounded-2xl"
                            />

                        </div>

                        {/* RECENT CARS */}
                        <div className="bg-gray-900 border border-gray-800 rounded-3xl shadow-2xl overflow-hidden">

                            <div className="p-6 border-b border-gray-800">

                                <h2 className="text-2xl font-bold">
                                    🚘 Recent Cars
                                </h2>

                            </div>

                            {/* MOBILE CARDS */}
                            <div className="lg:hidden p-4 space-y-4">

                                {filteredCars.map((car) => (

                                    <div
                                        key={car.plateNumber}
                                        className="bg-gray-800 rounded-2xl p-4"
                                    >

                                        <div className="flex justify-between items-center mb-3">

                                            <h2 className="text-xl font-bold text-amber-400">
                                                {car.plateNumber}
                                            </h2>

                                            <span className="bg-green-600 px-3 py-1 rounded-full text-xs">
                                                Active
                                            </span>

                                        </div>

                                        <div className="space-y-2 text-sm">
                                            <p>🚗 {car.type}</p>
                                            <p>📌 {car.model}</p>
                                            <p>📞 {car.driver_phone}</p>
                                            <p>👨‍🔧 {car.mechanic_name}</p>
                                        </div>

                                        <div className="flex gap-2 mt-4">

                                            <button
                                                onClick={() =>
                                                    navigate(`/updatecar/${car.plateNumber}`)
                                                }
                                                className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-xl"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(car.plateNumber)
                                                }
                                                className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded-xl"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                ))}

                            </div>

                            {/* DESKTOP TABLE */}
                            <div className="hidden lg:block overflow-x-auto">

                                <table className="w-full">

                                    <thead className="bg-gray-800">

                                        <tr>
                                            <th className="p-4 text-left">Plate</th>
                                            <th className="p-4 text-left">Type</th>
                                            <th className="p-4 text-left">Model</th>
                                            <th className="p-4 text-left">Phone</th>
                                            <th className="p-4 text-left">Mechanic</th>
                                            <th className="p-4 text-left">Actions</th>
                                        </tr>

                                    </thead>

                                    <tbody>

                                        {filteredCars.map((car) => (

                                            <tr
                                                key={car.plateNumber}
                                                className="border-t border-gray-800 hover:bg-gray-800 transition"
                                            >

                                                <td className="p-4 text-amber-400 font-semibold">
                                                    {car.plateNumber}
                                                </td>

                                                <td className="p-4">
                                                    {car.type}
                                                </td>

                                                <td className="p-4">
                                                    {car.model}
                                                </td>

                                                <td className="p-4">
                                                    {car.driver_phone}
                                                </td>

                                                <td className="p-4">
                                                    {car.mechanic_name}
                                                </td>

                                                <td className="p-4">

                                                    <div className="flex gap-2">

                                                        <button
                                                            onClick={() =>
                                                                navigate(`/updatecar/${car.plateNumber}`)
                                                            }
                                                            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                handleDelete(car.plateNumber)
                                                            }
                                                            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Cars;