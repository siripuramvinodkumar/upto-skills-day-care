import { useState } from "react";
import Layout from "../components/layout/Layout";

function StaffDashboard() {

    const [attendance, setAttendance] = useState("Present");
    const [activity, setActivity] = useState("");
    const [food, setFood] = useState("");

    const [logs, setLogs] = useState([]);

    const [message, setMessage] = useState("");

    const handleSubmit = () => {

        const newLog = {
            attendance,
            activity,
            food,
            time: new Date().toLocaleTimeString()
        };

        setLogs([newLog, ...logs]);

        setActivity("");
        setFood("");

        setMessage("Child update submitted successfully");

        setTimeout(() => {
            setMessage("");
        }, 3000);
    };

    return (

        <Layout>

            <div className="space-y-8">

                {/* HEADER */}
                <div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Staff Dashboard
                    </h1>

                    <p className="text-slate-500 mt-1">
                        Manage child activities and daily updates
                    </p>

                </div>

                {/* SUCCESS MESSAGE */}
                {message && (
                    <div className="bg-green-100 text-green-700 px-4 py-3 rounded-2xl">
                        {message}
                    </div>
                )}

                {/* STATS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                        <p className="text-slate-500 text-sm">
                            Today's Attendance
                        </p>

                        <h2 className="text-3xl font-bold text-blue-600 mt-2">
                            24
                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                        <p className="text-slate-500 text-sm">
                            Active Children
                        </p>

                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            18
                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                        <p className="text-slate-500 text-sm">
                            Meal Updates
                        </p>

                        <h2 className="text-3xl font-bold text-orange-500 mt-2">
                            12
                        </h2>

                    </div>

                </div>

                {/* FORM */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                    <div className="mb-6">

                        <h2 className="text-2xl font-semibold text-slate-800">
                            Update Child Information
                        </h2>

                        <p className="text-slate-500 mt-1">
                            Add attendance, activity, and meal updates
                        </p>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <select
                            value={attendance}
                            onChange={(e) => setAttendance(e.target.value)}
                            className="border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option>Present</option>
                            <option>Absent</option>
                        </select>

                        <input
                            placeholder="Activity (Playing, Sleeping)"
                            value={activity}
                            onChange={(e) => setActivity(e.target.value)}
                            className="border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <input
                            placeholder="Food (Milk, Rice)"
                            value={food}
                            onChange={(e) => setFood(e.target.value)}
                            className="border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2"
                        />

                    </div>

                    <button
                        onClick={handleSubmit}
                        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
                    >
                        Submit Update
                    </button>

                </div>

                {/* RECENT LOGS */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                    <div className="mb-6">

                        <h2 className="text-2xl font-semibold text-slate-800">
                            Recent Updates
                        </h2>

                        <p className="text-slate-500 mt-1">
                            Latest daycare activity logs
                        </p>

                    </div>

                    {logs.length === 0 ? (

                        <div className="text-center py-10 text-slate-500">
                            No updates yet
                        </div>

                    ) : (

                        <div className="space-y-4">

                            {logs.map((log, index) => (

                                <div
                                    key={index}
                                    className="border border-slate-200 rounded-2xl p-5 hover:bg-slate-50 transition"
                                >

                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                                        <div>

                                            <p className="font-semibold text-slate-800">
                                                {log.activity || "Activity Update"}
                                            </p>

                                            <p className="text-slate-500 text-sm mt-1">
                                                ⏰ {log.time}
                                            </p>

                                        </div>

                                        <div className="flex gap-3 flex-wrap">

                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                log.attendance === "Present"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}>
                                                {log.attendance}
                                            </span>

                                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                                🍽 {log.food}
                                            </span>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>
                    )}

                </div>

            </div>

        </Layout>
    );
}

export default StaffDashboard;