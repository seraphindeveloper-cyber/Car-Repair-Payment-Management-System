import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Bill() {
    const { id } = useParams();
    const [bill, setBill] = useState(null);

    useEffect(() => {
        if (!id) return;

        axios.get(`http://localhost:3000/payment/${id}`)
            .then(res => setBill(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!bill) return <p>Loading...</p>;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
            <div className="bg-white text-black p-8 rounded-xl w-[500px] shadow-xl">

                <h1 className="text-2xl font-bold text-center mb-4">
                    CAR SERVICE INVOICE
                </h1>

                <hr className="mb-4" />

                <p><b>Bill ID:</b> {bill.paymentNumber}</p>
                <p><b>Date:</b> {bill.paymentDate}</p>

                <p><b>Car:</b> {bill.plateNumber} - {bill.model}</p>

                <p><b>Service:</b> {bill.serviceName}</p>

                <p><b>Service Price:</b> {bill.servicePrice} RWF</p>

                <p className="text-xl font-bold mt-4">
                    Total Paid: {bill.amountPaid} RWF
                </p>

                <button
                    onClick={handlePrint}
                    className="mt-6 bg-blue-600 text-white px-4 py-2 rounded w-full"
                >
                    Print Bill
                </button>

            </div>
        </div>
    );
}

export default Bill;