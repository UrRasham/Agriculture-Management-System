import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const { user } = useAuth();

    return (
        <header className="top-navbar">

            <div className="navbar-left">

                <button className="mobile-menu-button">
                    ☰
                </button>

                <h5>
                    Agricultural Management System
                </h5>

            </div>

            <div className="navbar-right">

                <button className="notification-button">
                    🔔
                </button>

                <div className="user-info">

                    <div className="user-avatar">
                        {user?.full_name?.charAt(0).toUpperCase()}
                    </div>

                    <div className="user-details">

                        <strong>
                            {user?.full_name}
                        </strong>

                        <small>
                            Farmer
                        </small>

                    </div>

                </div>

            </div>

        </header>
    );
};

export default Navbar;