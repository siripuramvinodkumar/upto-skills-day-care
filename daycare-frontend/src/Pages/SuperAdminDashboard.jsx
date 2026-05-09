import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/layout/Layout";


function SuperAdminDashboard() {

    const [daycares, setDaycares] = useState([]);
    // const [daycares, setDaycares] = useState([]);

    useEffect(() => {
        fetchDaycares();
    }, []);


    const fetchDaycares = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/v1/daycares"
            );

            setDaycares(res.data.data);

        } catch (error) {

            console.error(error);
        }
    };

    return (

        <Layout>

            <div className="space-y-8">

                {/* HEADER */}
                <div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Super Admin Dashboard
                    </h1>

                    <p className="text-slate-500 mt-1">
                        Platform-wide monitoring and management
                    </p>

                </div>

                {/* ANALYTICS */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                        <p className="text-slate-500 text-sm">
                            Total Daycares
                        </p>

                        <h2 className="text-4xl font-bold text-blue-600 mt-2">
                            {daycares.length}
                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                        <p className="text-slate-500 text-sm">
                            Active Parents
                        </p>

                        <h2 className="text-4xl font-bold text-green-600 mt-2">
                            129
                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                        <p className="text-slate-500 text-sm">
                            Staff Members
                        </p>

                        <h2 className="text-4xl font-bold text-orange-500 mt-2">
                            32
                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                        <p className="text-slate-500 text-sm">
                            Platform Revenue
                        </p>

                        <h2 className="text-4xl font-bold text-purple-600 mt-2">
                            ₹2.4L
                        </h2>

                    </div>

                </div>



                {/* MAIN GRID */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                    {/* DAYCARE MANAGEMENT */}
                    <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                        <div className="flex items-center justify-between mb-6">

                            <div>

                                <h2 className="text-2xl font-semibold text-slate-800">
                                    Daycare Management
                                </h2>

                                <p className="text-slate-500 mt-1">
                                    Monitor all daycare centers
                                </p>

                            </div>

                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition">
                                Add New
                            </button>

                        </div>

                        <div className="space-y-4">

                            {daycares.map((d) => (

                                <div
                                    key={d.id}
                                    className="border border-slate-200 rounded-2xl p-5 hover:bg-slate-50 transition"
                                >

                                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

                                        <div>

                                            <h3 className="text-xl font-bold text-slate-800">
                                                {d.name}
                                            </h3>

                                            <p className="text-slate-500 mt-1">
                                                {d.description}
                                            </p>

                                            <div className="flex gap-4 mt-3 flex-wrap text-sm">

                                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                                                    📍 {d.location}
                                                </span>

                                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                                                    💰 ₹{d.fees}
                                                </span>

                                            </div>

                                        </div>

                                        <div className="flex gap-3">

                                            <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-xl transition">
                                                View
                                            </button>

                                            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition">
                                                Remove
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                    {/* RIGHT PANEL */}
                    <div className="space-y-6">

                        {/* ACTIVITY */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                            <h2 className="text-2xl font-semibold text-slate-800 mb-5">
                                Recent Activity
                            </h2>

                            <div className="space-y-4">

                                <div className="border-l-4 border-blue-500 pl-4">
                                    <p className="font-medium text-slate-800">
                                        New daycare added
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        2 hours ago
                                    </p>
                                </div>

                                <div className="border-l-4 border-green-500 pl-4">
                                    <p className="font-medium text-slate-800">
                                        Parent registered
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        5 hours ago
                                    </p>
                                </div>

                                <div className="border-l-4 border-orange-500 pl-4">
                                    <p className="font-medium text-slate-800">
                                        Staff update submitted
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        Yesterday
                                    </p>
                                </div>

                            </div>

                        </div>

                        {/* QUICK ACTIONS */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                            <h2 className="text-2xl font-semibold text-slate-800 mb-5">
                                Quick Actions
                            </h2>

                            <div className="space-y-3">

                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition">
                                    Create Admin
                                </button>

                                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium transition">
                                    Export Reports
                                </button>

                                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-medium transition">
                                    Manage Users
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>
    );
}

export default SuperAdminDashboard;