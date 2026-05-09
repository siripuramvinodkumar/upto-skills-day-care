import { useEffect, useState } from "react";
import axios from "axios";

function DaycareList() {
    const [daycares, setDaycares] = useState([]);
    const [location, setLocation] = useState("");
    const [minFees, setMinFees] = useState("");

    useEffect(() => {
        fetchDaycares();
    }, []);

    const fetchDaycares = async () => {
        try {
            let url = "http://localhost:5000/api/v1/daycares?";

            if (location) url += `location=${location}&`;
            if (minFees) url += `minFees=${minFees}&`;

            const res = await axios.get(url);
            setDaycares(res.data.data);
        } catch (error) {
            console.error("Error fetching daycares:", error);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Available Daycares</h2>

            {/* 🔍 Filters */}
            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    placeholder="Search by location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Min Fees"
                    value={minFees}
                    onChange={(e) => setMinFees(e.target.value)}
                    style={{ marginLeft: "10px" }}
                />

                <button onClick={fetchDaycares} style={{ marginLeft: "10px" }}>
                    Search
                </button>
            </div>

            {/* 📦 Cards */}
            {daycares.length === 0 ? (
                <p>No daycares found</p>
            ) : (
                daycares.map((d) => (
                    <div
                        key={d.id}
                        style={{
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            margin: "10px 0",
                            padding: "15px",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
                        }}
                    >
                        <h3>{d.name}</h3>
                        <p>{d.description}</p>
                        <p><b>Location:</b> {d.location}</p>
                        <p><b>Fees:</b> ₹{d.fees}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default DaycareList;