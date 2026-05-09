import { useNavigate } from "react-router-dom";
import PublicNavbar from "../components/PublicNavbar";

function Home() {
    const navigate = useNavigate();

    const sectionStyle = {
        padding: "60px 20px",
        textAlign: "center"
    };

    const buttonStyle = {
        padding: "12px 20px",
        margin: "10px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "16px"
    };

    const cardContainer = {
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
        marginTop: "30px"
    };

    const card = {
        width: "250px",
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    };

    return (
        <div style={{ fontFamily: "Arial", background: "#f8fafc" }}>

            {/* ✅ REUSABLE NAVBAR */}
            <PublicNavbar />

            {/* HERO */}
            <div style={sectionStyle}>
                <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
                    Smart Daycare Management Platform
                </h1>

                <p style={{
                    fontSize: "18px",
                    color: "#555",
                    maxWidth: "700px",
                    margin: "0 auto"
                }}>
                    Manage daycare operations, monitor child activities,
                    track attendance, and improve parent communication
                    through a modern digital platform.
                </p>

                <div style={{ marginTop: "30px" }}>
                    <button
                        style={{
                            ...buttonStyle,
                            background: "#2563eb",
                            color: "white"
                        }}
                        onClick={() => navigate("/login")}
                    >
                        Get Started
                    </button>

                    <button
                        style={{
                            ...buttonStyle,
                            background: "#e2e8f0"
                        }}
                    >
                        Learn More
                    </button>
                </div>
            </div>

            {/* FEATURES */}
            <div style={sectionStyle}>
                <h2>Platform Features</h2>

                <div style={cardContainer}>

                    <div style={card}>
                        <h3>Live Monitoring</h3>
                        <p>
                            Parents can monitor daycare activities
                            and receive updates in real time.
                        </p>
                    </div>

                    <div style={card}>
                        <h3>Attendance Tracking</h3>
                        <p>
                            Staff can manage attendance and activity
                            logs efficiently.
                        </p>
                    </div>

                    <div style={card}>
                        <h3>Secure Authentication</h3>
                        <p>
                            OTP and password-based login system
                            with role-based access.
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Home;