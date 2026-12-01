import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {

    const { logout } = useAuth();

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: "📊",
        },
        {
            name: "My Farms",
            path: "/farms",
            icon: "🚜",
        },
        {
            name: "Crops",
            path: "/crops",
            icon: "🌱",
        },
        {
            name: "Activities",
            path: "/activities",
            icon: "🌾",
        },
        {
            name: "Harvests",
            path: "/harvests",
            icon: "🌾",
        },
        {
            name: "Expenses",
            path: "/expenses",
            icon: "💰",
        },
        {
            name: "Income",
            path: "/income",
            icon: "📈",
        },
        {
            name: "Inventory",
            path: "/inventory",
            icon: "📦",
        },
        {
            name: "Reports",
            path: "/reports",
            icon: "📑",
        },
        {
            name: "Profile",
            path: "/profile",
            icon: "👤",
        },
    ];

    return (
        <aside className="sidebar">

            {/* =========================
                SIDEBAR BRAND
            ========================== */}

            <div className="sidebar-brand">

                <span className="brand-icon">
                    🌾
                </span>

                <span>
                    AgroManage
                </span>

            </div>


            {/* =========================
                SIDEBAR MENU
            ========================== */}

            <nav className="sidebar-menu">

                {menuItems.map((item) => (

                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar-link active"
                                : "sidebar-link"
                        }
                    >

                        <span className="sidebar-icon">
                            {item.icon}
                        </span>

                        <span>
                            {item.name}
                        </span>

                    </NavLink>

                ))}

            </nav>


            {/* =========================
                LOGOUT
            ========================== */}

            <div className="sidebar-bottom">

                <button
                    className="logout-button"
                    onClick={logout}
                >

                    <span>
                        🚪
                    </span>

                    Logout

                </button>

            </div>

        </aside>
    );
};

export default Sidebar;