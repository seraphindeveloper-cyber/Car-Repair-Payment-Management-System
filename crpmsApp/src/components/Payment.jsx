import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Payment() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        amountPaid: "",
        paymentDate: "",
        recordNumber: ""
    });

    const [records, setRecords] = useState([]);
    const [payments, setPayments] = useState([]);

    // LOAD DATA
    useEffect(() => {

        axios.get("http://localhost:3000/servicesrecord")
            .then(res => setRecords(res.data))
            .catch(err => console.error(err));

        axios.get("http://localhost:3000/payments")
            .then(res => setPayments(res.data))
            .catch(err => console.error(err));

    }, []);

    // AUTO FILL AMOUNT FROM SELECTED RECORD
    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "recordNumber") {

            const selectedRecord = records.find(
                (r) => r.recordNumber == value
            );

            setForm({
                ...form,
                recordNumber: value,
                amountPaid: selectedRecord ? selectedRecord.servicePrice : ""
            });

        } else {
            setForm({
                ...form,
                [name]: value
            });
        }
    };

    // SUBMIT PAYMENT
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post("http://localhost:3000/payment", {
                ...form,
                paymentDate: form.paymentDate || new Date().toISOString().split("T")[0]
            });

            alert("Payment successful 💰");

            setForm({
                amountPaid: "",
                paymentDate: "",
                recordNumber: ""
            });

            navigate("/Reports");

        } catch (err) {
            console.error(err);
            alert("Payment failed");
        }
    };

    // STATS
    const totalRevenue = payments.reduce(
        (sum, p) => sum + Number(p.amountPaid),
        0
    );

    return (
        <>
            <Header />

            <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-6">

                {/* HEADER STATS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

                    <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
                        <h3 className="text-gray-400">Total Payments</h3>
                        <h1 className="text-3xl font-bold">{payments.length}</h1>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
                        <h3 className="text-gray-400">Total Revenue</h3>
                        <h1 className="text-3xl font-bold text-amber-400">
                            {totalRevenue} RWF
                        </h1>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
                        <h3 className="text-gray-400">Pending Records</h3>
                        <h1 className="text-3xl font-bold text-yellow-400">
                            {records.length}
                        </h1>
                    </div>

                </div>

                {/* MAIN GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* PAYMENT FORM (TOP CARD STYLE) */}
                    <div className="lg:col-span-1 bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl">

                        <h1 className="text-2xl font-bold mb-4 text-center">
                            💳 Make Payment
                        </h1>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                            <select
                                name="recordNumber"
                                value={form.recordNumber}
                                onChange={handleChange}
                                className="p-3 rounded bg-gray-800 border border-amber-500"
                                required
                            >
                                <option value="">Select Service Record</option>

                                {records.map((r) => (
                                    <option key={r.recordNumber} value={r.recordNumber}>
                                        #{r.recordNumber} - {r.serviceCode} - {r.plateNumber}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="number"
                                name="amountPaid"
                                value={form.amountPaid}
                                readOnly
                                className="p-3 rounded bg-gray-800 border border-amber-500"
                            />

                            <input
                                type="date"
                                name="paymentDate"
                                value={form.paymentDate}
                                onChange={handleChange}
                                className="p-3 rounded bg-gray-800 border border-amber-500"
                            />

                            <button
                                type="submit"
                                className="bg-amber-500 text-black hover:bg-green-700 py-3 rounded font-bold transition"
                            >
                                Pay Now
                            </button>

                        </form>

                    </div>

                    {/* RECENT PAYMENTS (UNDER FORM PANEL) */}
                    <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl">

                        <h2 className="text-xl font-bold mb-4">
                            🧾 Recent Payments
                        </h2>

                        <div className="space-y-3 max-h-[500px] overflow-y-auto">

                            {payments.slice(0, 8).map((p) => (

                                <div
                                    key={p.paymentNumber}
                                    className="flex justify-between items-center bg-gray-800 p-4 rounded-lg"
                                >

                                    <div>
                                        <p className="font-bold text-amber-400">
                                            {p.amountPaid} RWF
                                        </p>
                                        <p className="text-sm text-gray-300">
                                            {p.serviceName} - {p.plateNumber}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            Service: {p.serviceCode} | Date: {p.serviceDate}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => navigate(`/bill/${p.paymentNumber}`)}
                                        className="text-black bg-amber-500 font-bold hover:scale-105 border border-amber-500 rounded"
                                    >
                                        View Bill
                                    </button>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Payment;