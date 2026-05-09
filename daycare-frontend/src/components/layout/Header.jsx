import { useLocation } from "react-router-dom";

function Header() {

    const location = useLocation();

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const handleLogout = () => {

        localStorage.clear();

        window.location.href = "/login";
    };

    // 📌 PAGE TITLES
    const pageTitles = {

        "/admin": "Admin Dashboard",
        "/parent": "Parent Dashboard",
        "/staff": "Staff Dashboard",
        "/superadmin": "Super Admin Dashboard",

        "/daycares": "Daycare Management",
        "/payments": "Payments",
        "/notifications": "Notifications",
        "/attendance": "Attendance",
        "/activities": "Activities",
        "/reports": "Reports",
        "/users": "User Management"
    };

    const currentTitle =
        pageTitles[location.pathname] || "Dashboard";

    // 🎨 ROLE COLORS
    const roleColors = {

        parent: "bg-green-100 text-green-700",
        staff: "bg-orange-100 text-orange-700",
        daycare_admin: "bg-blue-100 text-blue-700",
        super_admin: "bg-purple-100 text-purple-700"
    };

    return (

        <div className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between sticky top-0 z-40">

            {/* LEFT */}
            <div>

                <h1 className="text-3xl font-bold text-slate-800">
                    {currentTitle}
                </h1>

                <p className="text-slate-500 mt-1">
                    Welcome back, {user?.name}
                </p>

            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-5">

                {/* NOTIFICATION */}
                <button className="relative bg-slate-100 hover:bg-slate-200 transition w-11 h-11 rounded-full flex items-center justify-center">

                    <span className="text-xl">
                        🔔
                    </span>

                    <span className="absolute top-1 right-1 bg-red-500 w-3 h-3 rounded-full"></span>

                </button>

                {/* USER */}
                <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-2xl">

                    {/* AVATAR */}
                    <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">

                        {user?.name?.charAt(0)?.toUpperCase() || "U"}

                    </div>

                    {/* INFO */}
                    <div>

                        <p className="font-semibold text-slate-800">
                            {user?.name || "User"}
                        </p>

                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                            roleColors[user?.role]
                        }`}>
                            {user?.role}
                        </span>

                    </div>

                </div>

                {/* LOGOUT */}
                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-medium transition"
                >
                    Logout
                </button>

            </div>

        </div>
    );
}

export default Header;