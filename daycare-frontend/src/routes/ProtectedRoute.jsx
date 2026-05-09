import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    // ❌ Not logged in
    if (!token || !user) {
        return <Navigate to="/login" />;
    }

    // 🔥 Normalize role
    const role = user.role?.trim().toLowerCase();

    // ❌ Role not allowed
    if (allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to="/login" />;
    }

    // ✅ Access granted
    return children;
}

export default ProtectedRoute;