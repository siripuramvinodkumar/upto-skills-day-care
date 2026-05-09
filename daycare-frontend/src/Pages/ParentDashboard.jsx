import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/layout/Layout";

function ParentDashboard() {

    const [daycares, setDaycares] = useState([]);
    const [filtered, setFiltered] = useState([]);

    const [filters, setFilters] = useState({
        location: "",
        maxFees: ""
    });

    const [selected, setSelected] = useState(null);

    useEffect(() => {
        fetchDaycares();
    }, []);

    const fetchDaycares = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/v1/daycares"
            );

            setDaycares(res.data.data);
            setFiltered(res.data.data);

        } catch (err) {

            console.error(err);
        }
    };

    // 🔍 FILTER
    const applyFilter = () => {

        let data = [...daycares];

        if (filters.location) {
            data = data.filter((d) =>
                d.location
                    .toLowerCase()
                    .includes(filters.location.toLowerCase())
            );
        }

        if (filters.maxFees) {
            data = data.filter(
                (d) => d.fees <= Number(filters.maxFees)
            );
        }

        setFiltered(data);
    };

    const handleChange = (e) => {

        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    return (

        <Layout>

            <div className="space-y-8">

                {/* HEADER */}
                <div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Parent Dashboard
                    </h1>

                    <p className="text-slate-500 mt-1">
                        Explore and monitor daycare services
                    </p>

                </div>

                {/* STATS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <p className="text-slate-500 text-sm">
                            Available Daycares
                        </p>

                        <h2 className="text-3xl font-bold text-blue-600 mt-2">
                            {daycares.length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <p className="text-slate-500 text-sm">
                            Filtered Results
                        </p>

                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            {filtered.length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <p className="text-slate-500 text-sm">
                            Child Status
                        </p>

                        <h2 className="text-2xl font-bold text-orange-500 mt-2">
                            Safe & Active
                        </h2>
                    </div>

                </div>

                {/* FILTERS */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                    <div className="flex flex-col md:flex-row gap-4">

                        <input
                            className="flex-1 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            name="location"
                            placeholder="Search by location"
                            onChange={handleChange}
                        />

                        <input
                            className="flex-1 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            name="maxFees"
                            placeholder="Maximum fees"
                            onChange={handleChange}
                        />

                        <button
                            onClick={applyFilter}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
                        >
                            Apply Filters
                        </button>

                    </div>

                </div>

                {/* DAYCARE GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {filtered.map((d) => (

                        <div
                            key={d.id}
                            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition"
                        >

                            <div className="flex items-start justify-between">

                                <div>

                                    <h3 className="text-2xl font-bold text-slate-800">
                                        {d.name}
                                    </h3>

                                    <p className="text-slate-500 mt-2">
                                        {d.description}
                                    </p>

                                </div>

                            </div>

                            <div className="mt-6 space-y-2">

                                <p className="text-slate-700">
                                    📍 <span className="font-medium">Location:</span> {d.location}
                                </p>

                                <p className="text-slate-700">
                                    💰 <span className="font-medium">Fees:</span> ₹{d.fees}
                                </p>

                            </div>

                            <div className="mt-6">

                                <button
                                    onClick={() => setSelected(d)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition"
                                >
                                    View Details
                                </button>

                            </div>

                        </div>
                    ))}

                </div>

                {/* MODAL */}
                {selected && (

                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">

                        <div className="bg-white rounded-3xl p-8 w-full max-w-2xl shadow-2xl relative">

                            {/* CLOSE */}
                            <button
                                onClick={() => setSelected(null)}
                                className="absolute top-4 right-4 text-slate-500 hover:text-black text-xl"
                            >
                                ✕
                            </button>

                            {/* HEADER */}
                            <div>

                                <h2 className="text-3xl font-bold text-slate-800">
                                    {selected.name}
                                </h2>

                                <p className="text-slate-500 mt-2">
                                    {selected.description}
                                </p>

                            </div>

                            {/* INFO */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

                                <div className="bg-slate-100 rounded-2xl p-5">

                                    <h3 className="font-bold text-lg mb-4">
                                        📊 Child Activity
                                    </h3>

                                    <ul className="space-y-2 text-slate-700">
                                        <li>🟢 Check-in: 9:00 AM</li>
                                        <li>🍽 Lunch: 12:30 PM</li>
                                        <li>😴 Nap Time: 2:00 PM</li>
                                        <li>🎨 Activity Session: Active</li>
                                    </ul>

                                </div>

                                <div className="bg-slate-100 rounded-2xl p-5">

                                    <h3 className="font-bold text-lg mb-4">
                                        📷 Live Monitoring
                                    </h3>

                                    <img
                                        src="https://via.placeholder.com/400x200"
                                        alt="cctv"
                                        className="rounded-xl w-full"
                                    />

                                </div>

                            </div>

                            {/* NOTIFICATION */}
                            <div className="bg-green-100 text-green-700 rounded-2xl p-4 mt-6">

                                🔔 Your child is currently safe and participating in activities.

                            </div>

                            {/* ACTIONS */}
                            <div className="flex gap-4 mt-8">

                                <button
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
                                >
                                    Pay Fees
                                </button>

                                <button
                                    onClick={() => setSelected(null)}
                                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-xl font-medium transition"
                                >
                                    Close
                                </button>

                            </div>

                        </div>

                    </div>
                )}

            </div>

        </Layout>
    );
}

export default ParentDashboard;