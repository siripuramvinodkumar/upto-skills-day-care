import { useEffect, useState } from "react";
import axios from "axios";
import { deleteDaycare, updateDaycare } from "../api/daycare";
import Layout from "../components/layout/Layout";

function AdminDashboard() {

    const [daycares, setDaycares] = useState([]);
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        description: "",
        location: "",
        fees: ""
    });

    const [editingDaycare, setEditingDaycare] = useState(null);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        fetchDaycares();
    }, []);

    const fetchDaycares = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/v1/daycares"
            );

            setDaycares(res.data.data);

        } catch (err) {

            console.error(err);
        }
    };

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {

        setEditingDaycare(null);

        setForm({
            name: "",
            description: "",
            location: "",
            fees: ""
        });
    };

    // ➕ ADD
    const handleAdd = async () => {

        setError("");
        setMessage("");

        try {

            const token = localStorage.getItem("token");

            await axios.post(
                "http://localhost:5000/api/v1/daycares",
                form,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Daycare added successfully");

            resetForm();

            fetchDaycares();

        } catch (err) {

            setError("Failed to add daycare");
        }
    };

    // ❌ DELETE
    const handleDelete = async (id) => {

        if (!window.confirm("Delete this daycare?")) return;

        setLoading(true);

        setError("");
        setMessage("");

        try {

            await deleteDaycare(id);

            setMessage("Daycare deleted successfully");

            fetchDaycares();

        } catch (error) {

            setError(
                error.response?.data?.message || "Delete failed"
            );

        } finally {

            setLoading(false);
        }
    };

    // ✏️ EDIT
    const handleEdit = (daycare) => {

        setEditingDaycare(daycare);

        setForm({
            name: daycare.name || "",
            description: daycare.description || "",
            location: daycare.location || "",
            fees: daycare.fees || ""
        });
    };

    // 🔄 UPDATE
    const handleUpdate = async () => {

        setError("");
        setMessage("");

        try {

            await updateDaycare(
                editingDaycare.id,
                form
            );

            setMessage("Daycare updated successfully");

            resetForm();

            fetchDaycares();

        } catch (error) {

            setError(
                error.response?.data?.message || "Update failed"
            );
        }
    };

    return (

        <Layout>

            <div className="space-y-8">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">

                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            Admin Dashboard
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Manage your daycare centers
                        </p>
                    </div>

                </div>

                {/* ALERTS */}
                {message && (
                    <div className="bg-green-100 text-green-700 px-4 py-3 rounded-xl">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="bg-red-100 text-red-700 px-4 py-3 rounded-xl">
                        {error}
                    </div>
                )}

                {/* STATS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <h3 className="text-slate-500 text-sm">
                            Total Daycares
                        </h3>

                        <p className="text-3xl font-bold text-blue-600 mt-2">
                            {daycares.length}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <h3 className="text-slate-500 text-sm">
                            Active Listings
                        </h3>

                        <p className="text-3xl font-bold text-green-600 mt-2">
                            {daycares.length}
                        </p>
                    </div>

                </div>

                {/* FORM CARD */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                    <div className="mb-6">

                        <h2 className="text-2xl font-semibold text-slate-800">

                            {editingDaycare
                                ? "Edit Daycare"
                                : "Add New Daycare"}

                        </h2>

                        <p className="text-slate-500 mt-1">
                            Fill daycare details below
                        </p>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <input
                            className="border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            name="name"
                            placeholder="Daycare Name"
                            value={form.name}
                            onChange={handleChange}
                        />

                        <input
                            className="border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            name="location"
                            placeholder="Location"
                            value={form.location}
                            onChange={handleChange}
                        />

                        <input
                            className="border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2"
                            name="description"
                            placeholder="Description"
                            value={form.description}
                            onChange={handleChange}
                        />

                        <input
                            className="border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            name="fees"
                            placeholder="Fees"
                            value={form.fees}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="flex gap-3 mt-6">

                        {!editingDaycare ? (

                            <button
                                onClick={handleAdd}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
                            >
                                Add Daycare
                            </button>

                        ) : (

                            <>
                                <button
                                    onClick={handleUpdate}
                                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition"
                                >
                                    Update
                                </button>

                                <button
                                    onClick={resetForm}
                                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-xl font-medium transition"
                                >
                                    Cancel
                                </button>
                            </>
                        )}

                    </div>

                </div>

                {/* DAYCARE GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {daycares.map((d) => (

                        <div
                            key={d.id}
                            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition"
                        >

                            <div className="flex items-start justify-between">

                                <div>

                                    <h3 className="text-xl font-bold text-slate-800">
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

                            <div className="flex gap-3 mt-6">

                                <button
                                    onClick={() => handleEdit(d)}
                                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-xl font-medium transition"
                                >
                                    Edit
                                </button>

                                <button
                                    disabled={loading}
                                    onClick={() => handleDelete(d.id)}
                                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-medium transition"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </Layout>
    );
}

export default AdminDashboard;