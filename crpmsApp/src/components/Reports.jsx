import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import { FaCarSide } from "react-icons/fa6";

function CarReport() {

  const [data, setData] = useState([]);
  const [totalPaid, setTotalPaid] = useState(0);
  const [carsPaid, setCarsPaid] = useState(0);
  const [reportDate, setReportDate] = useState("");

  const generateReport = () => {

    axios.get(`http://localhost:3000/report?date=${reportDate}`)
      .then(res => {

        setData(res.data.report);
        setTotalPaid(res.data.totalPaid);
        setCarsPaid(res.data.carsPaid);

      })
      .catch(err => console.error(err));

  };
  const downloadReport = () => {

    const text = data.map(item => `
Plate: ${item.plateNumber}
Type: ${item.type}
Model: ${item.model}
Amount Paid: ${item.amountPaid}
Payment Date: ${item.paymentDate}
--------------------------------
`).join("");

    const blob = new Blob([text], {
      type: "text/plain"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "Monthly_Report.txt";

    link.click();
  };
  const shareWhatsApp = () => {

    const message =
      `Monthly Car Repair Report\n\n` +
      `Total Paid: ${totalPaid} RWF\n` +
      `Total Cars: ${carsPaid}`;

    const whatsappURL =
      `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      <Header />

      <main className="px-4 py-6 md:px-8 md:py-10">
        <header className="mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-gray-800 text-amber-400"><FaCarSide /></div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">🚗 Cars Repair Service & Payment Report</h1>
              <p className="text-gray-400">Generate monthly reports and export or share results.</p>
            </div>
          </div>
        </header>

        <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="flex-1 flex gap-3">
            <input
              type="date"
              value={reportDate}
              onChange={(e) => setReportDate(e.target.value)}
              className="w-full sm:w-64 bg-gray-800 border border-gray-700 text-white p-3 rounded"
            />
            <button onClick={generateReport} className="bg-amber-600 hover:bg-amber-700 text-black px-4 py-2 rounded font-semibold">Generate</button>
          </div>

          <div className="flex gap-2">
            <button className="p-2 rounded border bg-gray-800" onClick={() => window.print()}>🖨️ Print</button>
            <button className="p-2 rounded border bg-gray-800" onClick={downloadReport}>⬇️ Download</button>
            <button className="p-2 rounded border bg-gray-800" onClick={shareWhatsApp}>📤 WhatsApp</button>
          </div>
        </section>

        {/* Mobile card list */}
        <section className="space-y-4 md:hidden mb-6">
          {data.length > 0 ? (
            data.map((item, i) => (
              <div key={i} className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-amber-400 font-bold">{item.plateNumber}</p>
                    <p className="text-gray-300 text-sm">{item.type} • {item.model}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-400 font-bold">{item.amountPaid || 'Not Paid'} RWF</p>
                    <p className="text-xs text-gray-400">{item.paymentDate || 'Pending'}</p>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-400">
                  <p>Service: {item.serviceCode} • {item.serviceDate}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400">No report data. Generate a report to view results.</div>
          )}
        </section>

        {/* Desktop table */}
        <section className="hidden md:block mb-6">
          <div className="overflow-x-auto rounded-lg border border-gray-700">
            <table className="w-full">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th className="p-4 text-left">Plate</th>
                  <th className="p-4 text-left">Type</th>
                  <th className="p-4 text-left">Model</th>
                  <th className="p-4 text-left">Service Date</th>
                  <th className="p-4 text-left">Service Code</th>
                  <th className="p-4 text-left">Amount Paid</th>
                  <th className="p-4 text-left">Payment Date</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, idx) => (
                  <tr key={idx} className="border-t border-gray-700 text-center">
                    <td className="p-4 text-left">{item.plateNumber}</td>
                    <td className="p-4 text-left">{item.type}</td>
                    <td className="p-4 text-left">{item.model}</td>
                    <td className="p-4 text-left">{item.serviceDate}</td>
                    <td className="p-4 text-left">{item.serviceCode}</td>
                    <td className="p-4 text-left">{item.amountPaid || 'Not Paid'}</td>
                    <td className="p-4 text-left">{item.paymentDate || 'Pending'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
            <h2 className="text-lg font-bold text-gray-300">Total Paid Money</h2>
            <p className="text-2xl mt-2">{totalPaid} RWF</p>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
            <h2 className="text-lg font-bold text-gray-300">Total Cars</h2>
            <p className="text-2xl mt-2">{carsPaid}</p>
          </div>
        </section>

        {/* Approval / Footer info */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gray-800 text-gray-200 p-4 rounded-lg">
            <h3 className="font-semibold">Approved by:</h3>
            <p className="mt-4">Signature: ____________________</p>
          </div>
          <div className="bg-gray-800 text-gray-200 p-4 rounded-lg">
            <h3 className="font-semibold">Approved at:</h3>
            <p className="mt-4">Date: ____________________</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default CarReport;