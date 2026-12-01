import { useEffect, useState } from "react";
import "../../styles/farm.css";
import { Link } from "react-router-dom";
import api from "../../services/api";

const Farms = () => {
    const [farms, setFarms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH ALL FARMS
    // ==========================================

    const fetchFarms = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/farms");

            console.log("Farms API response:", response.data);

            setFarms(response.data.farms || []);

        } catch (error) {
            console.error("Fetch farms error:", error);

            setError(
                error.response?.data?.message ||
                "Failed to load farms."
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // LOAD FARMS WHEN PAGE OPENS
    // ==========================================

    useEffect(() => {
        fetchFarms();
    }, []);

    // ==========================================
    // DELETE FARM
    // ==========================================

    const handleDelete = async (farmId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this farm?"
        );

        if (!confirmed) {
            return;
        }

        try {

            await api.delete(`/farms/${farmId}`);

            setFarms((currentFarms) =>
                currentFarms.filter(
                    (farm) => farm.farm_id !== farmId
                )
            );

        } catch (error) {

            console.error("Delete farm error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to delete farm."
            );
        }
    };

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="farms-page">

                <div className="page-header">
                    <div>
                        <h2>My Farms 🚜</h2>
                        <p>
                            Manage and monitor all your registered farms.
                        </p>
                    </div>
                </div>

                <div className="dashboard-card text-center">
                    <p className="mb-0">
                        Loading farms...
                    </p>
                </div>

            </div>
        );
    }

    // ==========================================
    // PAGE
    // ==========================================

    return (
        <div className="farms-page">

            {/* ==========================================
                PAGE HEADER
            ========================================== */}

            <div className="page-header">

                <div>
                    <h2>My Farms 🚜</h2>

                    <p>
                        Manage and monitor all your registered farms.
                    </p>
                </div>

                <Link
                    to="/farms/add"
                    className="btn btn-success"
                >
                    + Add Farm
                </Link>

            </div>


            {/* ==========================================
                ERROR MESSAGE
            ========================================== */}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}


            {/* ==========================================
                EMPTY STATE
            ========================================== */}

            {farms.length === 0 ? (

                <div className="empty-state">

                    <div className="empty-icon">
                        🚜
                    </div>

                    <h4>
                        No Farms Added Yet
                    </h4>

                    <p>
                        Start by adding your first farm.
                    </p>

                    <Link
                        to="/farms/add"
                        className="btn btn-success"
                    >
                        + Add Your First Farm
                    </Link>

                </div>

            ) : (

                /* ==========================================
                   FARM CARDS
                ========================================== */

                <div className="farm-grid">

                    {farms.map((farm) => (

                        <div
                            className="farm-card"
                            key={farm.farm_id}
                        >

                            {/* FARM HEADER */}

                            <div className="farm-card-header">

                                <div className="farm-icon">
                                    🚜
                                </div>

                                <div>

                                    <h5>
                                        {farm.farm_name}
                                    </h5>

                                    <span>
                                        📍 {farm.location}
                                    </span>

                                </div>

                            </div>


                            {/* FARM DETAILS */}

                            <div className="farm-details">

                                <div>

                                    <small>
                                        Land Area
                                    </small>

                                    <strong>
                                        {farm.land_area}{" "}
                                        {farm.land_unit || ""}
                                    </strong>

                                </div>


                                <div>

                                    <small>
                                        Soil Type
                                    </small>

                                    <strong>
                                        {farm.soil_type || "N/A"}
                                    </strong>

                                </div>

                            </div>


                            {/* IRRIGATION */}

                            <div className="farm-details">

                                <div>

                                    <small>
                                        Irrigation
                                    </small>

                                    <strong>
                                        {farm.irrigation_available
                                            ? "Available"
                                            : "Not Available"}
                                    </strong>

                                </div>

                                <div>

                                    <small>
                                        Farm ID
                                    </small>

                                    <strong>
                                        #{farm.farm_id}
                                    </strong>

                                </div>

                            </div>


                            {/* DESCRIPTION */}

                            {farm.description && (

                                <p className="farm-description">
                                    {farm.description}
                                </p>

                            )}


                            {/* ACTIONS */}

                            <div className="farm-actions">

                                <Link
                                    to={`/farms/${farm.farm_id}`}
                                    className="btn btn-outline-success btn-sm"
                                >
                                    View
                                </Link>


                                <Link
                                    to={`/farms/edit/${farm.farm_id}`}
                                    className="btn btn-outline-primary btn-sm"
                                >
                                    Edit
                                </Link>


                                <button
                                    type="button"
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() =>
                                        handleDelete(
                                            farm.farm_id
                                        )
                                    }
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
};

export default Farms;