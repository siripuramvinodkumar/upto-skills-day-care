import { Link, useLocation } from "react-router-dom";

function Sidebar() {

    const location = useLocation();

    // 🔐 GET USER
    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const role = user?.role;

    // 🎯 ROLE MENUS
    const menus = {

        parent: [
            {
                name: "Dashboard",
                path: "/parent"
            },
            {
                name: "My Child",
                path: "/my-child"
            },
            {
                name: "Payments",
                path: "/payments"
            },
            {
                name: "Notifications",
                path: "/notifications"
            }
        ],

        staff: [
            {
                name: "Dashboard",
                path: "/staff"
            },
            {
                name: "Attendance",
                path: "/attendance"
            },
            {
                name: "Activities",
                path: "/activities"
            },
            {
                name: "Meal Updates",
                path: "/meals"
            }
        ],

        daycare_admin: [
            {
                name: "Dashboard",
                path: "/admin"
            },
            {
                name: "Daycares",
                path: "/daycares"
            },
            {
                name: "Parents",
                path: "/parents"
            },
            {
                name: "Reports",
                path: "/reports"
            }
        ],

        super_admin: [
            {
                name: "Dashboard",
                path: "/superadmin"
            },
            {
                name: "All Daycares",
                path: "/all-daycares"
            },
            {
                name: "Users",
                path: "/users"
            },
            {
                name: "Revenue",
                path: "/revenue"
            },
            {
                name: "Platform Settings",
                path: "/platform-settings"
            }
        ]
    };

    // GET CURRENT MENU
    const menuItems = menus[role] || [];

    // ROLE TITLE
    const roleTitles = {
        parent: "Parent Portal",
        staff: "Staff Panel",
        daycare_admin: "Admin Panel",
        super_admin: "Super Admin"
    };

    return (

        <div className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">

            {/* LOGO */}
            <div className="px-6 py-6 border-b border-slate-800">

                <h1 className="text-2xl font-bold text-blue-400">
                    Daycare Platform
                </h1>

                <p className="text-slate-400 text-sm mt-1">
                    {roleTitles[role]}
                </p>

            </div>

            {/* MENU */}
            <div className="flex-1 px-4 py-6 space-y-2">

                {menuItems.map((item) => (

                    <Link
                        key={item.name}
                        to={item.path}
                        className={`block px-4 py-3 rounded-xl transition font-medium ${
                            location.pathname === item.path
                                ? "bg-blue-600 text-white"
                                : "text-slate-300 hover:bg-slate-800 hover:text-white"
                        }`}
                    >
                        {item.name}
                    </Link>

                ))}

            </div>

            {/* FOOTER */}
            <div className="p-4 border-t border-slate-800">

                <div className="bg-slate-800 rounded-xl p-4">

                    <p className="text-sm text-slate-300">
                        Logged in as
                    </p>

                    <p className="font-semibold mt-1">
                        {user?.name || "User"}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                        {role}
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Sidebar;