import { useNavigate } from "react-router-dom";

function PublicNavbar() {
    const navigate = useNavigate();

    const buttonStyle = {
        padding: "10px 16px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
    };

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px",
                background: "white",
                borderBottom: "1px solid #ddd"
            }}
        >
            {/* LOGO */}
            <h2
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/")}
            >
                Daycare Platform
            </h2>

            {/* LINKS */}
            <div style={{ display: "flex", gap: "10px" }}>

                <button
                    style={buttonStyle}
                    onClick={() => navigate("/")}
                >
                    Home
                </button>

                <button
                    style={buttonStyle}
                    onClick={() => navigate("/daycares")}
                >
                    Daycares
                </button>

                <button
                    style={buttonStyle}
                    onClick={() => navigate("/register")}
                >
                    Register
                </button>

                <button
                    style={{
                        ...buttonStyle,
                        background: "#2563eb",
                        color: "white"
                    }}
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>

            </div>
        </div>
    );
}

export default PublicNavbar;