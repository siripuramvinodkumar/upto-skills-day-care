import { useEffect, useState } from "react";
import axios from "axios";
import PublicNavbar from "../components/PublicNavbar";

function PublicDaycares() {

    const [daycares, setDaycares] = useState([]);
    const [filtered, setFiltered] = useState([]);

    const [filters, setFilters] = useState({
        location: "",
        search: ""
    });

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

        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const applyFilters = () => {

        let data = [...daycares];

        if (filters.location) {
            data = data.filter((d) =>
                d.location
                    .toLowerCase()
                    .includes(filters.location.toLowerCase())
            );
        }

        if (filters.search) {
            data = data.filter((d) =>
                d.name
                    .toLowerCase()
                    .includes(filters.search.toLowerCase())
            );
        }

        setFiltered(data);
    };

    const card = {
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        marginBottom: "20px"
    };

    const input = {
        padding: "10px",
        marginRight: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc"
    };

    return (
        <>
            <PublicNavbar />

            <div
                style={{
                    padding: "40px",
                    background: "#f8fafc",
                    minHeight: "100vh"
                }}
            >

                <h1 style={{ marginBottom: "20px" }}>
                    Explore Daycares
                </h1>

                {/* FILTERS */}
                <div style={{ marginBottom: "30px" }}>

                    <input
                        style={input}
                        name="search"
                        placeholder="Search daycare"
                        onChange={handleChange}
                    />

                    <input
                        style={input}
                        name="location"
                        placeholder="Search location"
                        onChange={handleChange}
                    />

                    <button onClick={applyFilters}>
                        Apply
                    </button>

                </div>

                {/* LIST */}
                {filtered.map((d) => (
                    <div key={d.id} style={card}>

                        <h2>{d.name}</h2>

                        <p>{d.description}</p>

                        <p>
                            <b>Location:</b> {d.location}
                        </p>

                        <p>
                            <b>Fees:</b> ₹{d.fees}
                        </p>

                        <button>
                            View Details
                        </button>

                    </div>
                ))}

            </div>
        </>
    );
}

export default PublicDaycares;